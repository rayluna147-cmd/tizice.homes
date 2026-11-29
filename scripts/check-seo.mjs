import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('[ERROR] dist 目录不存在，请先执行 npm run build');
  process.exit(1);
}

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === '_astro') continue;
      walkHtml(full, list);
    } else if (entry.name.endsWith('.html')) {
      list.push(full);
    }
  }
  return list;
}

const htmlFiles = walkHtml(distDir);
const titles = new Map();
let errors = 0;

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    console.error(`[SEO ERROR] ${rel}: 缺少 <title>`);
    errors++;
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) {
      console.error(`[SEO ERROR] ${rel}: Title 与 ${titles.get(t)} 重复 ("${t}")`);
      errors++;
    }
    titles.set(t, rel);
  }

  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) {
    console.error(`[SEO ERROR] ${rel}: 缺少 Meta Description`);
    errors++;
  }

  const h1Matches = html.match(/<h1[\s>]/gi) ?? [];
  if (h1Matches.length !== 1) {
    console.error(`[SEO ERROR] ${rel}: H1 数量异常 (${h1Matches.length})`);
    errors++;
  }

  if (!/<link\s+rel="canonical"\s+href="https:\/\/tizice\.homes\/[^"]*"/i.test(html)) {
    console.error(`[SEO ERROR] ${rel}: 缺少有效 Canonical`);
    errors++;
  }

  const imgTags = html.match(/<img\s+[^>]*>/gi) ?? [];
  for (const img of imgTags) {
    if (!/\salt="[^"]*"/i.test(img)) {
      console.error(`[SEO ERROR] ${rel}: 存在缺少 alt 属性的 <img>`);
      errors++;
    }
  }

  const ldScripts = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const [, jsonText] of ldScripts) {
    try {
      JSON.parse(jsonText);
    } catch {
      console.error(`[SEO ERROR] ${rel}: JSON-LD 格式无效`);
      errors++;
    }
  }
}

const sitemapPath = path.join(distDir, 'sitemap-0.xml');
if (fs.existsSync(sitemapPath)) {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  if (sitemapXml.includes('/404/') || sitemapXml.includes('/search/')) {
    console.error('[SEO ERROR] Sitemap 包含不应索引的 /404/ 或 /search/');
    errors++;
  }
} else {
  console.error('[SEO ERROR] 未找到 dist/sitemap-0.xml');
  errors++;
}

console.log(`SEO 检查完成：共检查 ${htmlFiles.length} 个页面，唯一 Title ${titles.size} 个，发现 ${errors} 个错误。`);
if (errors > 0) process.exit(1);
