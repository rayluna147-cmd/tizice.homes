export interface ClientInfo {
  slug: string;
  name: string;
  platforms: string[];
  core: string;
  license: string;
  protocols: string[];
  summary: string;
  strengths: string[];
  limitations: string[];
  speedTestNotes: string;
  updatedAt: string;
}

export const CLIENTS_DATA: ClientInfo[] = [
  {
    slug: 'clash',
    name: 'Clash 生态（Mihomo / Meta）',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    core: 'Mihomo (原 Clash.Meta)',
    license: '开源（GPL-3.0）',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    summary: '以规则分流（Rule-based Routing）见长的代理内核生态，目前主流维护分支为 Mihomo（原 Clash.Meta）。',
    strengths: ['YAML 配置生态成熟，绝大多数机场原生提供 Clash 订阅。', '支持精细化域名、IP、GEOIP 与进程分流规则。', '内置延迟测试与自动测速故障转移策略组（url-test / fallback）。'],
    limitations: ['原版 Clash 内核已停止维护，需迁移至 Mihomo 内核以获得新协议支持。', '内置延迟测试为 HTTP URL 探测，不代表实际下载带宽。'],
    speedTestNotes: '使用 url-test 时建议统一测试目标 URL（如 gstatic generate_204）并结合独立带宽工具验证。',
    updatedAt: '2026-11-29',
  },
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    platforms: ['Windows', 'macOS', 'Linux'],
    core: 'Mihomo (Clash.Meta)',
    license: '开源（GPL-3.0）',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'AnyTLS'],
    summary: '基于 Tauri 构建的跨平台桌面端图形界面，内置 Mihomo 内核，兼顾低内存占用与现代配置管理。',
    strengths: ['原生支持 TUN 模式与系统代理切换，适合桌面端全流量接管。', '支持配置覆写（Merge / Script），便于在不修改机场原订阅的前提下自定义分流。', '跨 Windows、macOS 与 Linux 保持一致交互体验。'],
    limitations: ['开启 TUN 模式需要管理员/系统服务权限。', '版本迭代较快，升级前建议备份本地覆写脚本。'],
    speedTestNotes: '实测机场速度时建议在系统代理与 TUN 模式下分别记录，避免虚拟网卡开销干扰对比。',
    updatedAt: '2026-11-29',
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)'],
    core: '自研闭源内核',
    license: '商业买断（App Store 非国区）',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    summary: 'iOS 平台普及率极高的网络代理工具，支持几乎所有主流机场订阅格式与常见传输协议。',
    strengths: ['对旧协议与新协议（如 VLESS Reality、Hysteria2）跟进迅速。', '支持直接导入通用订阅链接、二维码与多种规则集。', '内置连通性测试（PING / TCP / HTTP）与流量统计。'],
    limitations: ['仅在非中国大陆区 App Store 发售，需外区 Apple ID。', '复杂脚本与 MitM 能力弱于 Surge 或 Quantumult X。'],
    speedTestNotes: '建议将连通性测试方式设为“CONNECT”或“HTTP”而非单纯 ICMP，以更贴近真实握手延迟。',
    updatedAt: '2026-11-29',
  },
  {
    slug: 'quantumult-x',
    name: 'Quantumult X',
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)'],
    core: '自研闭源内核',
    license: '商业买断（App Store 非国区）',
    protocols: ['Shadowsocks', 'VMess', 'Trojan', 'HTTP/HTTPS'],
    summary: '面向进阶用户的 iOS 网络调试与代理工具，以重写（Rewrite）、MitM 与脚本扩展能力著称。',
    strengths: ['强大的分流策略、重写规则与自定义脚本生态。', '策略组测速与节点切换界面清晰直观。'],
    limitations: ['对部分新兴协议（如 VLESS、Hysteria2）原生支持滞后，常需依赖机场提供兼容节点。', '新手配置门槛高于 Shadowrocket。'],
    speedTestNotes: '测试前需确认机场订阅是否包含 Quantumult X 支持的协议节点，避免因协议不支持误判节点失效。',
    updatedAt: '2026-11-29',
  },
  {
    slug: 'stash',
    name: 'Stash',
    platforms: ['iOS', 'iPadOS', 'macOS'],
    core: '兼容 Clash 规则体系的自研内核',
    license: '商业买断（App Store 非国区）',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    summary: '在苹果生态中完整兼容 Clash YAML 配置规范的客户端，适合习惯 Clash 规则的用户在 iOS 上无缝迁移。',
    strengths: ['直接兼容绝大多数 Clash / Mihomo 配置文件与覆写逻辑。', '界面简洁，支持仪表盘流量监控与规则覆写。'],
    limitations: ['属于付费商业软件，需非国区 App Store 购买。'],
    speedTestNotes: '可复用桌面端相同的 Clash 规则与测速 URL，便于跨端对比延迟数据。',
    updatedAt: '2026-11-29',
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    platforms: ['Windows', 'Linux', 'macOS (Avalonia 新版)'],
    core: 'Xray-core / sing-box / Mihomo（可切换）',
    license: '开源（GPL-3.0）',
    protocols: ['VLESS', 'VMess', 'Shadowsocks', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    summary: 'Windows 平台长期主流的开源代理前端，支持灵活切换 Xray-core 与 sing-box 等多款底层内核。',
    strengths: ['支持批量真连接延迟测试与内置测速下载测试。', '多内核架构，对 Xray Reality 与 sing-box 新协议兼容性极佳。'],
    limitations: ['默认界面偏向工具型，复杂分流规则管理不如 Clash YAML 直观。'],
    speedTestNotes: 'v2rayN 内置“测试服务器速度”功能可快速初筛节点，但正式报告仍需记录测速目标地址与单/多线程参数。',
    updatedAt: '2026-11-29',
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    platforms: ['Android'],
    core: 'Xray-core / sing-box',
    license: '开源（GPL-3.0）',
    protocols: ['VLESS', 'VMess', 'Shadowsocks', 'Trojan', 'Hysteria2', 'WireGuard'],
    summary: 'Android 端广泛使用的开源代理客户端，轻量稳定，适合导入通用订阅与单节点分享链接。',
    strengths: ['开源免费、资源占用低，兼容绝大多数 Android 设备。', '支持按应用分流（Per-App Proxy）与真连接延迟测试。'],
    limitations: ['默认不直接解析 Clash YAML 订阅，需使用通用 Base64/节点订阅。'],
    speedTestNotes: '移动端测速易受 Wi-Fi 干扰或 5G 基站切换影响，实测时应注明网络类型与信号强度。',
    updatedAt: '2026-11-29',
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    core: 'sing-box 通用代理平台',
    license: '开源（GPL-3.0）',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'ShadowTLS', 'WireGuard'],
    summary: '新一代高性能通用代理内核，采用结构化 JSON 配置，全平台覆盖，被众多现代图形客户端用作底层核心。',
    strengths: ['性能开销低，对 Hysteria2、TUIC、VLESS Reality 等现代协议原生支持完善。', '统一桌面端与移动端核心行为，适合做跨平台一致性测试。'],
    limitations: ['JSON 配置语法较为严格，不同版本间存在配置字段废弃与迁移成本。'],
    speedTestNotes: '在对比不同协议性能（如 TCP 类协议与 QUIC/Hysteria2）时，使用同一版本 sing-box 内核可有效减少变量干扰。',
    updatedAt: '2026-11-29',
  },
];

export const PLATFORM_GUIDES = [
  {
    slug: 'windows',
    name: 'Windows 机场客户端',
    clients: ['clash-verge-rev', 'v2rayn', 'sing-box'],
    summary: 'Windows 平台推荐优先选择内置 Mihomo 内核的 Clash Verge Rev，或支持多内核切换的 v2rayN。',
  },
  {
    slug: 'macos',
    name: 'macOS 机场客户端',
    clients: ['clash-verge-rev', 'stash', 'sing-box'],
    summary: 'macOS 平台兼顾开源与商业生态，Clash Verge Rev 适合大多数用户，Stash 适合与 iOS 保持规则一致。',
  },
  {
    slug: 'android',
    name: 'Android 机场客户端',
    clients: ['v2rayng', 'sing-box', 'clash'],
    summary: 'Android 端开源生态丰富，v2rayNG 轻量稳定，sing-box 官方客户端与 Mihomo 衍生客户端适合进阶分流。',
  },
  {
    slug: 'ios',
    name: 'iOS 机场客户端',
    clients: ['shadowrocket', 'stash', 'quantumult-x', 'sing-box'],
    summary: 'iOS 端需通过非中国大陆区 App Store 获取客户端，Shadowrocket 通用性最高，Stash 适合 Clash 规则用户。',
  },
] as const;

export function getClientBySlug(slug: string): ClientInfo | undefined {
  return CLIENTS_DATA.find((c) => c.slug === slug);
}
