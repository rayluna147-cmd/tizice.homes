# TIZICE｜梯子测评 (`tizice.homes`)

**INDEPENDENT NETWORK REVIEWS** — 选择之前，先了解真实表现。

TIZICE 是面向中文用户的独立梯子测速、机场实测、网络性能研究、线路分析、IP/ASN 核验与客户端兼容性平台，采用 **Astro + TypeScript + Markdown + Pagefind** 静态优先架构，部署于 **GitHub + Cloudflare Pages**。

## 本地开发与质量检查

```bash
npm ci
npm run dev          # 启动本地开发服务器
npm run check        # Astro / TypeScript 类型检查
npm run validate:content # 校验文章 Frontmatter 与正文完整性
npm run build        # 生产构建（Astro 静态 HTML + Pagefind 中文索引）
npm run check:links  # 扫描 dist/ 失效内部链接与孤立页面
npm run check:seo    # 校验 Title/Description/H1/Canonical/JSON-LD/Sitemap
npm run qa           # 一键执行全部检查与构建
```

## Cloudflare Pages 部署配置

- **Framework preset**: `Astro`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Production branch**: `main`
- **Custom domain**: `tizice.homes`（启用强制 HTTPS 与统一无 www 规范域名）

## Bing Webmaster Tools 上线运营清单

上线并绑定 `https://tizice.homes` 后，前往 [Bing Webmaster Tools](https://www.bing.com/webmasters/) 完成以下步骤：

1. 添加站点 `https://tizice.homes` 并通过 DNS TXT 或 Meta 标签验证所有权。
2. 提交 XML Sitemap：`https://tizice.homes/sitemap-index.xml`。
3. 检查 `https://tizice.homes/robots.txt` 可正常访问且未屏蔽 Bingbot。
4. 使用 **URL Inspection** 抽检首页、`/speed-test/` 与核心文章页。
5. 使用 **Site Scan** 与 **Site Explorer** 定期排查抓取与索引异常。
6. 将 **Search Performance** 导出的真实展现、点击、CTR 与平均排名录入 `seo/bing-performance-template.csv`。
7. 配置 **IndexNow**：生成 32 位随机密钥，将密钥文本保存为 `public/<KEY>.txt`（不要提交到前端 JS），发布重要更新时执行：
   ```bash
   INDEXNOW_KEY=你的密钥 node scripts/indexnow/submit.mjs https://tizice.homes/guides/xxx/
   ```

## 数据录入规范

- **机场品牌档案**：编辑 `src/data/brands/index.ts`。未核验真实资料的品牌保持 `contentStatus: 'DRAFT'`；核验完成后改为 `'PUBLISHED'` 即可自动生成详情页、报告页与 Sitemap。
- **独立实测报告**：编辑 `src/data/reports/index.ts`。严禁编造实测成绩或泄露订阅链接/账号密码。
