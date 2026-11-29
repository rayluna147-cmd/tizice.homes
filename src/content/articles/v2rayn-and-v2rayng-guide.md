---
title: "v2rayN 与 v2rayNG 指南"
description: "对比 Windows 端 v2rayN 与 Android 端 v2rayNG 的内核架构、协议兼容性、内置测速功能与日常使用差异。"
slug: "v2rayn-and-v2rayng-guide"
category: "客户端"
tier: "A"
primaryKeyword: "v2rayN"
directAnswer: "v2rayN（桌面端）与 v2rayNG（Android 端）是开源生态中使用最广泛的轻量化代理前端，均支持 Xray-core 与 sing-box 内核，对 VLESS Reality、VMess、Shadowsocks、Trojan 与 Hysteria2 兼容性出色。"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
lastVerifiedAt: "2026-11-29"
sourceType: "EDITORIAL_ANALYSIS"
sources:
  - "v2rayN / v2rayNG 开源项目公开文档"
  - "TIZICE 客户端档案 (/clients/v2rayn/)"
contentStatus: "PUBLISHED"
faqs:
  - question: "v2rayN 可以直接导入 Clash 的 YAML 订阅吗？"
    answer: "原生推荐使用通用 Base64/节点订阅链接。部分新版本在切换内核后支持有限解析，但为了稳定性，建议从机场后台复制通用订阅或 v2ray 专用订阅。"
relatedSlugs:
  - "clash-client-compatibility-guide"
  - "sing-box-compatibility-guide"
  - "how-to-run-airport-speed-test"
---

## 一、v2rayN 与 v2rayNG 核心对比

| 维度 | [v2rayN](/clients/v2rayn/) | [v2rayNG](/clients/v2rayng/) |
| :--- | :--- | :--- |
| **主要平台** | Windows（新版亦支持 Linux/macOS） | Android |
| **底层内核** | 支持 Xray-core / sing-box / Mihomo 切换 | Xray-core / sing-box |
| **内置测速能力** | 支持批量真连接延迟测试与内置下载测速 | 支持批量真连接延迟测试 |
| **分流方式** | 路由规则集 + 系统代理 / TUN 模式 | 按应用分流（Per-App）+ 路由规则 |

## 二、使用 v2rayN 进行节点初筛的建议

v2rayN 内置了“测试服务器真连接延迟”与“测试服务器速度”两项实用功能，非常适合在新购机场订阅后快速剔除不可用节点。但如果需要撰写公开可对比的测试报告，仍应记录实际使用的内核版本、测速目标 URL 与本地宽带基线，详见 [机场测速指南](/guides/how-to-run-airport-speed-test/)。
