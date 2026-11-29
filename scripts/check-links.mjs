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
const existingRoutes = new Set();

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel === 'index.html') existingRoutes.add('/');
  else if (rel === '404.html') existingRoutes.add('/404/');
  else if (rel.endsWith('/index.html')) existingRoutes.add('/' + rel.slice(0, -'index.html'.length));
  else existingRoutes.add('/' + rel);
}

const inboundCounts = new Map([...existingRoutes].map((r) => [r, 0]));
let brokenLinks = 0;

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const hrefRegex = /<a\s+[^>]*href="([^"]+)"/gi;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const href = m[1];
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('#') ||
      href.startsWith('/rss.xml') ||
      href.startsWith('/sitemap-index.xml')
    ) {
      continue;
    }

    const cleanHref = href.split('#')[0].split('?')[0];
    const normalized = cleanHref.endsWith('/') ? cleanHref : `${cleanHref}/`;
    if (!existingRoutes.has(normalized)) {
      console.error(`[BROKEN LINK] ${path.relative(distDir, file)} -> ${href}`);
      brokenLinks++;
    } else {
      inboundCounts.set(normalized, (inboundCounts.get(normalized) ?? 0) + 1);
    }
  }
}

const orphans = [...inboundCounts.entries()]
  .filter(([route, count]) => count === 0 && route !== '/' && route !== '/404/')
  .map(([route]) => route);

console.log(`内部链接检查完成：共扫描 ${htmlFiles.length} 个 HTML 页面，失效链接 ${brokenLinks} 个，孤立页面 ${orphans.length} 个。`);
if (orphans.length > 0) {
  console.warn('[WARN] 孤立页面列表:', orphans.join(', '));
}
if (brokenLinks > 0) process.exit(1);
