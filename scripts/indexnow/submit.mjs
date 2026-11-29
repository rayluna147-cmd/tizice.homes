/**
 * IndexNow 提交脚本（用于通知 Bing 发现新发布、更新或删除的 URL）。
 * 注意：
 * 1. INDEXNOW_KEY 必须通过环境变量传入，严禁硬编码在公开前端代码中。
 * 2. 请在 public/<INDEXNOW_KEY>.txt 放置同名纯文本密钥文件以通过 Bing 所有权校验。
 * 3. IndexNow 仅用于通知抓取发现，不保证收录或排名。
 *
 * 用法：
 *   INDEXNOW_KEY=your_key node scripts/indexnow/submit.mjs https://tizice.homes/guides/xxx/
 */

import fs from 'node:fs';
import path from 'node:path';

const HOST = 'tizice.homes';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const BATCH_SIZE = 100;

function loadEnvKey() {
  if (process.env.INDEXNOW_KEY?.trim()) return process.env.INDEXNOW_KEY.trim();
  const envPath = path.resolve('.env');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    const match = content.match(/^INDEXNOW_KEY=(.+)$/m);
    if (match) return match[1].trim();
  }
  return '';
}

const key = loadEnvKey();
const urls = process.argv.slice(2).filter((u) => u.startsWith(`https://${HOST}/`));

if (!key || key.length < 8) {
  console.error('[IndexNow] 缺少有效环境变量 INDEXNOW_KEY（至少 8 位字母数字）。');
  process.exit(1);
}

if (urls.length === 0) {
  console.error(`[IndexNow] 请传入至少一个以 https://${HOST}/ 开头的有效 URL。`);
  process.exit(1);
}

async function submitBatch(batch) {
  const payload = {
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList: batch,
  };

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  console.log(`[IndexNow] 提交 ${batch.length} 条 URL -> HTTP ${res.status}`);
  if (!res.ok) {
    const text = await res.text();
    console.error(`[IndexNow] 提交失败响应: ${text}`);
    process.exitCode = 1;
  }
}

for (let i = 0; i < urls.length; i += BATCH_SIZE) {
  const slice = urls.slice(i, i + BATCH_SIZE);
  await submitBatch(slice);
}
