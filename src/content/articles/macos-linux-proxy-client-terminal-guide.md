---
title: "Mac（macOS）与 Linux 机场客户端配置教程：Clash Verge Rev、Stash 与终端代理怎么配？"
description: "专为 macOS 与 Linux 用户整理的机场客户端选型与配置指南：对比 Clash Verge Rev、Stash 与 sing-box，详解系统代理、TUN 虚拟网卡、Homebrew/Git/Docker 命令行走代理的实用方法。"
slug: "macos-linux-proxy-client-terminal-guide"
category: "客户端"
tier: "S"
primaryKeyword: "Mac 机场客户端教程"
directAnswer: "macOS 用户优先选择开源免费的 Clash Verge Rev（内置 Mihomo 内核），如果同时使用 iOS 且习惯商业软件生态可选 Stash；Linux 桌面端同样推荐 Clash Verge Rev，无图形界面的服务器环境则适合直接运行 Mihomo 或 sing-box 命令行内核，并配合 HTTP_PROXY 环境变量让终端工具走代理。"
publishedAt: "2026-12-07"
updatedAt: "2026-12-07"
lastVerifiedAt: "2026-12-07"
sourceType: "EDITORIAL_ANALYSIS"
sources:
  - "Clash Verge Rev / Mihomo / Stash / sing-box 官方公开文档"
  - "TIZICE 客户端百科 (/clients/macos/)"
contentStatus: "PUBLISHED"
faqs:
  - question: "Mac 开了 Clash Verge Rev 的系统代理，为什么终端里 brew update 和 git clone 还是超时？"
    answer: "因为 macOS 终端（Terminal / iTerm2）里的命令行工具默认不读取系统的 HTTP 代理设置。最省心的解决方式是直接开启 Clash Verge Rev 的 TUN 模式，或者在 ~/.zshrc 里加上 http_proxy / https_proxy 快捷别名。"
  - question: "Apple Silicon（M1/M2/M3/M4）芯片的 Mac 可以直接装 iOS 版小火箭吗？"
    answer: "可以，但体验远不如原生 macOS 客户端。iOS 版 Shadowrocket 在 Mac 上缺乏完善的菜单栏控制和终端代理集成，日常主力还是建议用原生的 Clash Verge Rev 或 Stash。"
  - question: "macOS 打开开源客户端提示“已损坏，无法打开”怎么办？"
    answer: "这是因为开源软件未向苹果缴纳公证年费触发了 Gatekeeper 拦截。确认是从官方 GitHub Releases 下载的正版安装包后，在终端执行 xattr -cr /Applications/应用名.app 即可正常打开。"
relatedSlugs:
  - "airport-beginner-tutorial-clash-shadowrocket"
  - "clash-shadowrocket-split-routing-ai-streaming"
  - "clash-client-compatibility-guide"
  - "sing-box-compatibility-guide"
---

## 一、为什么 Mac 和 Linux 用户的配置痛点跟 Windows 不一样？

网上 80% 的机场教程都是拿 Windows 演示的。但真换到 macOS 或 Linux 上，尤其是程序员、设计师和科研用户，马上会遇到几个非常典型的专属问题：
- 浏览器（Safari / Chrome）能上 Google，但终端里的 `brew`、`git`、`npm`、`pip`、`curl` 全部卡死超时；
- 下载了开源客户端，macOS 直接弹窗提示“软件已损坏，建议移到废纸篓”；
- Linux 桌面端（Ubuntu / Arch / Fedora）不同桌面环境的系统代理接口五花八门，开了系统代理却根本不生效。

这篇文章专门针对 **macOS 与 Linux** 两大系统，把客户端选型、首次安装排坑、以及终端命令行代理配置一次讲透。

## 二、macOS 与 Linux 主流客户端横向对比

| 客户端 | 适用系统 | 底层内核 | 收费方式 | 适用人群与特点 |
| :--- | :--- | :--- | :--- | :--- |
| **[Clash Verge Rev](/clients/clash-verge-rev/)** | macOS / Linux / Windows | Mihomo (Clash.Meta) | 开源免费 | **首选主力**，原生支持系统代理与 TUN 模式，配置覆写顺手 |
| **[Stash](/clients/stash/)** | macOS / iOS | 兼容 Clash 规则自研内核 | App Store 买断 | 苹果全家桶用户首选，iCloud 同步配置，界面与 macOS 契合度极高 |
| **[sing-box](/clients/sing-box/)** | macOS / Linux / 全平台 | sing-box | 开源免费 | 性能开销极低，适合进阶用户或 Linux 无头服务器命令行部署 |
| **[v2rayN](/clients/v2rayn/)** | Linux / macOS (Avalonia) | Xray / sing-box / Mihomo | 开源免费 | 习惯 Windows 版 v2rayN 操作逻辑的跨平台用户 |

## 三、macOS 上手配置三步走（以 Clash Verge Rev 为例）

### 第一步：选对芯片架构安装包
前往 Clash Verge Rev 官方 GitHub Releases 页面，注意区分你的 Mac 芯片：
- **M1 / M2 / M3 / M4 芯片**：下载文件名带 `aarch64.dmg`（或 `arm64`）的版本。
- **旧款 Intel 芯片**：下载文件名带 `x64.dmg` 的版本。

### 第二步：处理 macOS 隐私与安全拦截
把应用拖进“应用程序（Applications）”文件夹后，首次双击如果提示“无法验证开发者”或“已损坏”，先确认下载源来自官方 GitHub，然后在终端输入：
```bash
sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"
```
回车输入开机密码后，就能正常启动。

### 第三步：导入订阅并开启规则模式
导入机场后台的 Clash 订阅链接后，选中该配置卡片，在“代理”页保持 **规则（Rule）** 模式，选好延迟正常的节点，再打开“系统代理”。如果还需要让 ChatGPT / Claude 自动走美日新节点、国内软件直连，可以对照 [Clash 与小火箭分流规则实战教程](/guides/clash-shadowrocket-split-routing-ai-streaming/) 一步配好。

## 四、开发者必看：让终端（Git / Homebrew / Docker）走代理

在 macOS 和 Linux 上，让命令行工具走代理主要有两种流派，按需二选一即可：

### 方案 A：开启 TUN 模式（最省心，全自动）
在 Clash Verge Rev 设置里安装并启用服务模式后，打开 **TUN 模式（虚拟网卡）**。开启后，操作系统底层的 TCP/UDP 流量（包括 `git clone`、`brew install`、`curl`、VS Code 插件、Cursor）都会自动按分流规则走代理，完全不需要给每个软件单独填端口。

### 方案 B：终端按需开关环境变量（最轻量，不碰系统路由）
如果你不想开 TUN 模式（比如电脑同时要连公司内网 VPN），可以在 `~/.zshrc`（macOS 默认）或 `~/.bashrc`（Linux 默认）里加上两行快捷命令（假设本地混合端口为 `7897`）：
```bash
alias proxy='export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897'
alias unproxy='unset https_proxy http_proxy all_proxy'
```
保存后执行 `source ~/.zshrc`。以后在终端里需要拉 GitHub 代码或更新 Homebrew 前，敲一个 `proxy` 回车即可；用完敲 `unproxy` 立刻恢复直连，干净利落。

## 五、Linux 桌面端与服务器端的实用建议

1. **Ubuntu / Debian / Arch 桌面端**：直接安装 Clash Verge Rev 的 `.deb`、`AppImage` 或 AUR 包，优先使用 TUN 模式，可以绕开 GNOME / KDE / Hyprland 各自不同的系统代理兼容坑。
2. **纯命令行 Linux 服务器**：不需要装图形界面，直接下载对应架构的 `mihomo` 或 `sing-box` 二进制文件，配合 `systemd` 后台常驻，再通过本地代理端口给 `apt`、`docker` 或 `pip` 加速即可。

## 六、选机场时的跨平台注意点

如果你平时同时用 Mac 写代码、iPhone 刷信息、甚至还有一台 Linux 机器，挑选机场时一定要确认它**原生提供 Clash / Mihomo 订阅与通用订阅**，并且对同时在线设备数没有过于苛刻的限制。你可以直接参考我们持续核验更新的 [2026 机场综合排名与套餐档案](/brands/)，先买一个月付在自己的 Mac 和手机上同时跑一周，确认顺手再长期续费。
