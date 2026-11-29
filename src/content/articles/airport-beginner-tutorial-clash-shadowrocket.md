---
title: "新手从零开始用机场完整教程：订阅导入、分流规则、TUN 模式与常见报错排查"
description: "手把手教新手使用机场订阅：Windows、macOS、Android 与 iOS 客户端选择、一键导入订阅、规则模式与全局模式区别、TUN 虚拟网卡开启以及连不上网的常见排查步骤。"
slug: "airport-beginner-tutorial-clash-shadowrocket"
category: "客户端"
tier: "S"
primaryKeyword: "机场使用教程"
directAnswer: "新手使用机场只需四步：在对应系统安装靠谱客户端（电脑优先 Clash Verge Rev 或 v2rayN，iOS 用 Shadowrocket，安卓用 v2rayNG）→ 从机场后台复制对应格式的订阅链接并导入 → 开启“规则模式（Rule）”并开启系统代理 → 测一次延迟选定节点即可正常上网。"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
lastVerifiedAt: "2026-11-29"
sourceType: "EDITORIAL_ANALYSIS"
sources:
  - "Mihomo / Clash Verge Rev / v2rayN / Shadowrocket 公开配置规范"
  - "TIZICE 客户端百科 (/clients/)"
contentStatus: "PUBLISHED"
faqs:
  - question: "为什么导入订阅后，微信和淘宝变慢了？"
    answer: "八成是你不小心开成了“全局模式（Global）”，导致访问国内网站也绕了一圈海外节点。切换回“规则模式（Rule）”或“配置模式”即可恢复国内直连高速。"
  - question: "电脑开了系统代理，为什么命令行（Git/Terminal）还是连不上 GitHub？"
    answer: "很多命令行工具默认不走 Windows/macOS 的系统 HTTP 代理。最省心的办法是在 Clash Verge Rev 里直接开启 TUN 模式（虚拟网卡），或者在终端里手动设置 HTTP_PROXY 环境变量。"
  - question: "订阅链接发给朋友一起用可以吗？"
    answer: "强烈不建议。订阅链接等同于你的账号钥匙，不仅会直接消耗你的套餐流量，很多机场还会限制同时在线设备数或 IP 数，多人共用容易触发封号风控。"
relatedSlugs:
  - "clash-client-compatibility-guide"
  - "shadowrocket-compatibility-guide"
  - "v2rayn-and-v2rayng-guide"
  - "sing-box-compatibility-guide"
---

## 一、先搞懂基本逻辑：机场、订阅链接和客户端是什么关系？

很多第一次接触“机场”的新手，刚买完套餐对着后台一堆按钮发懵：什么是订阅链接？为什么还要下客户端？Clash 和小火箭有什么区别？

其实用一句大白话就能彻底讲明白：
- **机场（服务商）**：负责提供分布在香港、日本、新加坡、美国等地的服务器节点，相当于给你提供“中转通道”。
- **客户端（软件）**：装在你手机或电脑上的程序（比如 Clash Verge Rev、Shadowrocket、v2rayN），负责把你设备的网络请求加密发给机场节点。
- **订阅链接（Subscription URL）**：机场后台生成的一串网址，里面打包了所有节点的地址、端口、加密方式和分流规则。你只要把这串链接填进客户端，客户端就能自动把几十个节点一次性拉下来，以后机场换了新节点，点一下“更新订阅”就能同步，完全不用手动一个个敲配置。

搞懂这三者的关系，后面不管换什么设备、换哪家机场，流程都是一模一样的。

## 二、不同设备应该装哪个客户端？（2026 实用推荐）

不要去搜索引擎随便点排名靠前的“某某下载站”，那些地方经常夹带修改版甚至带木马的安装包。开源客户端一律优先去官方 GitHub Releases 页面下载，iOS 客户端一律去非中国大陆区 App Store 购买正版。

| 设备系统 | 新手首选客户端 | 备选客户端 | 核心特点 |
| :--- | :--- | :--- | :--- |
| **Windows** | [Clash Verge Rev](/clients/clash-verge-rev/) | [v2rayN](/clients/v2rayn/) | 界面现代，内置 Mihomo 内核，支持系统代理与 TUN 模式一键切换 |
| **macOS** | [Clash Verge Rev](/clients/clash-verge-rev/) | [Stash](/clients/stash/) | 兼容 Intel 与 Apple Silicon，配置覆写方便 |
| **Android** | [v2rayNG](/clients/v2rayng/) | [sing-box](/clients/sing-box/) / Mihomo 系 | 开源免费、耗电低，支持按 App 分流 |
| **iOS / iPadOS** | [Shadowrocket（小火箭）](/clients/shadowrocket/) | [Stash](/clients/stash/) / [Quantumult X](/clients/quantumult-x/) | 需外区 Apple ID 购买，几乎兼容市面上所有协议与机场订阅 |

如果你对各个客户端的协议支持还有疑问，可以直接翻阅 [TIZICE 客户端百科总览](/clients/)。

## 三、电脑端（Windows / macOS）从零配置四步走

这里以目前桌面端普及率最高的 **Clash Verge Rev** 为例，整个过程不超过三分钟：

### 第一步：复制机场后台的 Clash 订阅链接
登录你购买的机场用户面板，找到“一键订阅”或“复制订阅地址”。注意看清格式：如果你用的是 Clash Verge Rev，就选 **Clash / Mihomo 订阅**（不要错复制成 Shadowrocket 或纯节点 Base64，虽然部分新版本也能识别，但原生 Clash 订阅最省心）。

### 第二步：在客户端导入订阅
打开 Clash Verge Rev，点击左侧菜单的 **“订阅（Profiles）”**，把刚才复制的链接粘贴到顶部输入框，点击 **“导入（Import）”**。导入成功后，下方会出现一张新的配置卡片，**鼠标左键点一下这张卡片让它处于选中高亮状态**（很多新手导入完忘了点选中，结果一直连不上）。

### 第三步：选择节点并测一次延迟
点击左侧 **“代理（Proxies）”**，上方有三个模式标签：
- **规则（Rule）**：日常 99% 的时间都用这个！访问国内网站（微信、百度、B站、网银）直接走本地宽带，访问海外网站（Google、YouTube、ChatGPT、GitHub）自动走代理节点。
- **全局（Global）**：电脑上所有流量不管国内外全部走代理。只在排查分流问题，或者做 [单节点完整测速](/guides/how-to-run-airport-speed-test/) 时才临时开启。
- **直连（Direct）**：相当于暂时关闭代理分流，全部走本地宽带。

在“规则”模式下，点一下节点分组右上角的闪电/测速图标，等待几秒看到每个节点后面出现毫秒数（例如 `65ms`、`120ms`）。避开显示 `Timeout`（超时）的节点，挑一个延迟较低的香港、日本或新加坡节点点选即可。

### 第四步：开启系统代理开关
点击左侧 **“设置（Settings）”**，把 **“系统代理（System Proxy）”** 开关打开。此时打开浏览器访问 Google 或 YouTube，如果能正常加载，说明配置已经完全成功。

## 四、进阶必懂：什么是 TUN 模式？什么时候该开？

用了一段时间电脑端后，你可能会遇到一个经典问题：浏览器能上 Google 了，但 VS Code 下载插件超时、终端里 `git clone` 报错、或者某些海外客户端软件和联机游戏依然连不上网。

原因很简单：**系统代理（System Proxy）只是一条“礼貌的建议”**。Chrome、Edge 这些浏览器会乖乖听话走代理，但很多命令行程序、游戏客户端和 UWP 应用根本不读取系统代理设置。

这时候就需要打开 **TUN 模式（虚拟网卡模式）**。开启 TUN 模式后，客户端会在你的电脑里虚拟出一张网卡，把操作系统底层的全部网络流量接管进来，再严格按照 Clash 的分流规则（国内直连、海外走代理）分发出去。

**开启 TUN 模式的注意事项**：
1. Windows 上首次开启通常需要先在设置里安装并启用“服务模式（Service Mode）”，需要管理员权限。
2. 如果你同时开了公司内网 VPN（比如 EasyConnect、GlobalProtect 等），**不要同时开 TUN 模式**，两个虚拟网卡会互相抢路由导致断网。
3. 平时如果不玩游戏、不用命令行，只用浏览器上网，其实单开“系统代理”就足够轻快省电。

## 五、手机端（iOS 小火箭 / Android v2rayNG）配置要点

### iOS 端（Shadowrocket 小火箭）
1. 登录机场面板，点击“一键导入 Shadowrocket”按钮，或者点击小火箭右上角 `+` 号，类型选 **Subscribe（订阅）**，把订阅链接填进 URL 栏后点右上角保存。
2. 在首页把 **“全局路由（Global Routing）”** 设为 **“配置（Config）”**（千万不要长期放在“代理”，否则刷国内 App 会狂耗套餐流量）。
3. 点击顶部“连通性测试”，挑一个延迟正常的节点，打开顶部主开关，首次连接会提示添加 VPN 配置，输入锁屏密码允许即可。

### Android 端（v2rayNG）
1. 点左上角菜单进入 **“订阅分组设置”**，点右上角 `+` 号，备注随便填，地址粘贴机场的通用订阅链接后保存。
2. 回到主界面，点右上角三个点 → **“更新订阅”**，拉取全部节点列表。
3. 再点右上角三个点 → **“测试全部配置真连接”**，选中延迟正常的节点，点击右下角启动按钮。
4. 建议在设置里开启 **“绕过局域网及中国大陆地址”**，避免国内 App 走代理变慢。

## 六、新手最常遇到的 6 个报错与排查清单

遇到连不上网别急着骂机场跑路，按下面顺序排一遍，90% 的问题自己 2 分钟就能定位：

| 现象 | 最常见原因 | 对应解决办法 |
| :--- | :--- | :--- |
| **所有节点全红 Timeout** | 1. 电脑/手机系统时间不准（误差超过 90 秒会导致 VMess/TLS 握手失败）<br>2. 订阅已过期或节点端口变更 | 开启系统“自动同步时间”；在客户端里点击“更新订阅” |
| **延迟显示正常但网页打不开** | 浏览器装了其他代理插件（如 SwitchyOmega）冲突，或 DNS 缓存异常 | 关闭冲突的浏览器插件，尝试无痕窗口测试，或切换节点 |
| **提示无法解析订阅 / 节点格式错误** | 客户端内核太老，不支持机场新上的 VLESS Reality / Hysteria2 协议 | 升级到最新版的 Clash Verge Rev / v2rayN / Shadowrocket |
| **白天飞快，晚上 9 点转圈** | 晚高峰国际出口拥堵或热门香港节点人太多 | 切换冷门地区节点（如新加坡、台湾、日本），参考 [晚高峰判断指南](/guides/peak-hours-airport-speed-guide/) |
| **关掉客户端后电脑上不了网** | 异常退出时系统代理没自动关闭，浏览器还在往已关闭的本地端口发请求 | 重新打开客户端再正常退出，或在 Windows 设置 → 网络 → 代理里手动关闭代理 |
| **能上 Google 但打不开 ChatGPT / Netflix** | 当前节点出口 IP 被目标平台风控拦截 | 换用标注支持流媒体/AI 的节点（通常日、新、美、台节点成功率更高） |

## 七、写在最后的安全习惯

1. **定期更新客户端**：代理协议和 TLS 指纹对抗一直在演进，每隔一两个月检查一下客户端更新，能避开很多莫名其妙的兼容报错。
2. **保护好订阅链接**：截图求助别人排查问题时，务必给订阅 URL 和节点域名打码。
3. **如果你还在挑机场**：可以先去首页看看我们的 [精选机场综合排名](/brands/)，记住第一原则——**先买月付亲自试一周，顺手再续费**。
