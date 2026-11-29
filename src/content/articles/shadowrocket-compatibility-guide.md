---
title: "Shadowrocket 小火箭兼容性指南"
description: "解析 Shadowrocket（小火箭）在 iOS 端的协议支持、订阅导入格式、连通性测试口径与规则分流注意事项。"
slug: "shadowrocket-compatibility-guide"
category: "客户端"
tier: "A"
primaryKeyword: "小火箭兼容性"
directAnswer: "Shadowrocket（小火箭）是 iOS 端通用性最强的代理客户端之一，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2 等绝大多数机场协议，直接兼容通用订阅链接与二维码导入。"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
lastVerifiedAt: "2026-11-29"
sourceType: "EDITORIAL_ANALYSIS"
sources:
  - "TIZICE Shadowrocket 客户端档案 (/clients/shadowrocket/)"
  - "TIZICE iOS 客户端平台指南 (/clients/ios/)"
contentStatus: "PUBLISHED"
faqs:
  - question: "小火箭里的连通性测试数字为什么和桌面端 Clash 不一样？"
    answer: "小火箭默认可选择 ICMP、TCP（CONNECT）或 HTTP 测试方式。建议在设置中将测试方法设为 CONNECT 或 HTTP，以更接近真实代理握手耗时。"
relatedSlugs:
  - "clash-client-compatibility-guide"
  - "v2rayn-and-v2rayng-guide"
  - "sing-box-compatibility-guide"
---

## 一、Shadowrocket 的核心兼容优势

在 [iOS 平台客户端](/clients/ios/) 中，[Shadowrocket](/clients/shadowrocket/) 之所以成为机场默认推荐工具，主要因为三点：
- **协议覆盖极全**：从传统的 SS/Trojan 到较新的 VLESS Reality、Hysteria2 与 TUIC 均能快速跟进支持。
- **订阅格式门槛低**：直接支持绝大多数机场后台提供的“一键导入”通用订阅链接。
- **轻量稳定**：后台保活与内存占用控制良好，适合绝大多数日常移动场景。

## 二、iOS 端测速与使用建议

1. **区分全局路由模式**：使用“配置（Config）”模式进行日常分流；若需要用网页测速工具评估单节点真实速度，建议临时切换至“代理（Proxy）”模式，避免测速域名被分流直连。
2. **注意移动网络变量**：5G/4G 信号波动与基站切换会显著影响抖动与吞吐量，移动端测试结果不宜直接与有线宽带桌面端做横向排名。
