---
title: "网络抖动和丢包率有什么区别？"
description: "依据 RFC 3393 解释网络抖动（Jitter）与丢包率（Packet Loss）的定义、成因、对实时音视频和 TCP 吞吐的不同影响及排查方法。"
slug: "jitter-vs-packet-loss"
category: "稳定性"
tier: "A"
primaryKeyword: "网络抖动"
directAnswer: "网络抖动（Jitter）衡量连续数据包到达时间间隔的波动幅度，而丢包率（Packet Loss）衡量未能到达目的地的数据包比例。高抖动主要导致语音断续和延迟忽高忽低，高丢包则会触发 TCP 拥塞降速甚至断流。"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
lastVerifiedAt: "2026-11-29"
sourceType: "EDITORIAL_ANALYSIS"
sources:
  - "IETF RFC 3393 - IP Packet Delay Variation Metric for IP Performance Metrics (IPPM)"
  - "TIZICE 抖动与丢包专题 (/speed/jitter/)"
contentStatus: "PUBLISHED"
faqs:
  - question: "抖动多少以内算优秀？"
    answer: "对于跨境代理链路，抖动稳定在 10ms 以内通常体验非常顺滑；若超过 30ms，语音会议与实时交互会开始出现明显不适。"
  - question: "为什么 2% 的丢包就会让下载速度大幅下降？"
    answer: "在高延迟的跨境链路上，TCP 拥塞控制算法会将丢包视为网络拥塞信号，主动大幅缩减拥塞窗口（cwnd）并触发重传，从而使单线程吞吐骤降。"
relatedSlugs:
  - "how-to-test-airport-stability"
  - "what-is-ping-and-airport-latency"
  - "peak-hours-airport-speed-guide"
---

## 一、抖动与丢包率的核心区别

很多用户在排查网络卡顿时，只看平均 Ping 值，却忽略了决定体验下限的两个关键指标：**抖动（Jitter）**与**丢包率（Packet Loss）**。

| 对比维度 | 网络抖动（Jitter） | 丢包率（Packet Loss） |
| :--- | :--- | :--- |
| **技术定义** | 相邻数据包延迟的变化差值（单位 ms） | 发出但未成功送达的数据包占比（单位 %） |
| **典型成因** | 路由队列排队波动、Wi-Fi 干扰、服务器 CPU 瞬时高负载 | 国际出口严重拥堵、链路物理故障、运营商限速丢弃 |
| **对浏览/下载影响** | 页面响应时快时慢 | 触发 TCP 重传与拥塞降速，严重时页面加载超时 |
| **对实时语音/游戏影响** | 声音忽快忽慢、电音、操作手感飘忽 | 掉线、断流、画面定格 |

## 二、为什么高抖动同样致命？

假设节点 A 的延迟稳定在 120ms（抖动 2ms），节点 B 的平均延迟只有 80ms，但波动范围在 40ms 到 220ms 之间（抖动 45ms）。在视频会议、在线协作或远程桌面中，节点 A 的实际体验往往远好于节点 B，因为接收端缓冲区能够轻松适应恒定延迟，却难以平滑剧烈波动的延迟。

## 三、如何同时测量抖动与丢包？

在实测时，建议结合以下方法：
- 使用支持抖动与丢包输出的测速工具（如 Cloudflare Speed Test 或连续多轮探测）。
- 先排除本地 Wi-Fi 干扰（切换有线网线复测）。
- 区分平峰与晚高峰，更多方法详见 [抖动专题](/speed/jitter/) 与 [丢包率专题](/speed/packet-loss/)。
