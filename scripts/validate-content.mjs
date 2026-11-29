import fs from 'node:fs';
import path from 'node:path';

const articlesDir = path.resolve('src/content/articles');
const files = fs.readdirSync(articlesDir).filter((f) => f.endsWith('.md'));

let errors = 0;
let totalChars = 0;
const slugs = new Set();

const requiredKeys = [
  'title',
  'description',
  'slug',
  'category',
  'primaryKeyword',
  'directAnswer',
  'publishedAt',
  'updatedAt',
  'lastVerifiedAt',
  'sourceType',
  'contentStatus',
];

for (const file of files) {
  const fullPath = path.join(articlesDir, file);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    console.error(`[ERROR] ${file}: 缺少有效 YAML Frontmatter`);
    errors++;
    continue;
  }

  const [, frontmatter, body] = match;
  for (const key of requiredKeys) {
    if (!new RegExp(`^${key}:`, 'm').test(frontmatter)) {
      console.error(`[ERROR] ${file}: 缺少必填字段 "${key}"`);
      errors++;
    }
  }

  const slugMatch = frontmatter.match(/^slug:\s*"?([^"\r\n]+)"?/m);
  if (slugMatch) {
    const slug = slugMatch[1].trim();
    if (slugs.has(slug)) {
      console.error(`[ERROR] ${file}: slug "${slug}" 重复`);
      errors++;
    }
    slugs.add(slug);
  }

  const cleanBody = body.replace(/\s+/g, '');
  totalChars += cleanBody.length;
  if (cleanBody.length < 300) {
    console.error(`[ERROR] ${file}: 正文过短 (${cleanBody.length} 字符)`);
    errors++;
  }
}

console.log(`内容校验完成：共检查 ${files.length} 篇文章，正文合计 ${totalChars} 字符，发现 ${errors} 个错误。`);
if (errors > 0) process.exit(1);
