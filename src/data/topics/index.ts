export interface TopicPageData {
  slug: string;
  section: 'speed' | 'routes' | 'ip';
  title: string;
  h1: string;
  description: string;
  eyebrow: string;
  directAnswer: string;
  keyPoints: Array<{ title: string; body: string }>;
  comparisonRows?: Array<{ metric: string; detail: string; impact: string }>;
  relatedArticleSlugs: string[];
  updatedAt: string;
}

export const SPEED_TOPICS: TopicPageData[] = [
  {
    slug: 'download',
    section: 'speed',
    title: '下载速度测试：单线程与多线程吞吐量解读 - TIZICE',
    h1: '下载速度测试：如何客观评估机场节点带宽',
    description: '解析机场下载速度测试的核心方法，区分单线程与多线程带宽差异，说明晚高峰拥堵对实际视频加载与文件下载的影响。',
    eyebrow: 'SPEED / DOWNLOAD',
    directAnswer: '评估机场下载速度不能只看多线程峰值，单线程下载速度更能反映日常网页加载、流媒体缓冲和单连接文件传输的真实体验。',
    keyPoints: [
      { title: '单线程 vs 多线程', body: '多线程测试通过并发连接压满带宽，容易掩盖单连接限速或高延迟下的 TCP 窗口瓶颈；单线程测试更贴近日常浏览与视频播放。' },
      { title: '单位换算标准', body: '网络测速常用 Mbps（兆比特每秒），文件下载常用 MB/s（兆字节每秒），换算关系为 1 MB/s = 8 Mbps。' },
      { title: '测试目标节点选择', body: '应选择与代理出口地理位置接近的测速节点，避免跨洲回程把目标服务器瓶颈误判为代理节点限速。' },
    ],
    comparisonRows: [
      { metric: '单线程下载', detail: '单一 TCP/QUIC 连接持续拉取数据', impact: '直接影响 4K 视频起播、网页资源加载与常规下载' },
      { metric: '多线程下载', detail: '并发 4–16 条连接同时拉取数据', impact: '反映节点总带宽上限，但可能掩盖单连接抖动' },
    ],
    relatedArticleSlugs: ['download-vs-upload-speed', 'complete-ladder-speed-test-guide'],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'upload',
    section: 'speed',
    title: '上传速度测试：视频会议、云盘同步与回传表现 - TIZICE',
    h1: '上传速度测试：为什么上传带宽同样决定使用体验',
    description: '说明机场上传速度测试的测量方法，分析国内宽带不对称带宽限制以及上传不足对远程办公和实时通话的影响。',
    eyebrow: 'SPEED / UPLOAD',
    directAnswer: '家用宽带本身存在上下行不对称限制，测速时必须先记录本地裸连上传上限，再评估代理节点的上传衰减比例。',
    keyPoints: [
      { title: '先测本地基线', body: '中国大陆常见家庭宽带上传多在 30–100 Mbps 之间，代理上传不可能超过本地物理宽带上限。' },
      { title: '关键应用场景', body: 'Zoom/Teams 视频会议、Git 推送大仓库、云端备份与远程桌面高度依赖稳定上传带宽。' },
      { title: '上行拥塞导致下行变慢', body: '当上行链路被打满时，TCP ACK 确认包排队延迟会直接拖慢下载速度。' },
    ],
    relatedArticleSlugs: ['download-vs-upload-speed', 'how-to-run-airport-speed-test'],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'ping',
    section: 'speed',
    title: '机场延迟与 Ping 测试：ICMP、TCP 与 URL 延迟区别 - TIZICE',
    h1: '机场延迟与 Ping 测试：正确理解 RTT 与握手耗时',
    description: '拆解 ICMP Ping、TCP Ping 与 HTTP URL 测试的区别，解释物理距离如何决定延迟下限以及为何低延迟不等于高速度。',
    eyebrow: 'SPEED / LATENCY',
    directAnswer: '客户端中常见的“延迟”大多是 HTTP URL 探测耗时（含 DNS、TCP/TLS 握手与目标响应），而非单纯的 ICMP Ping；物理光速决定了跨境延迟的硬下限。',
    keyPoints: [
      { title: '三类延迟口径', body: 'ICMP Ping 仅测网络层往返；TCP Ping 测传输层握手；URL Test 测完整代理链路到目标站的响应。' },
      { title: '地理距离下限', body: '珠三角到香港专线 RTT 可低至 15–30ms，而跨太平洋到美西通常在 130–180ms 以上。' },
      { title: '延迟与带宽独立', body: '高带宽节点可能延迟较高，低延迟节点若负载过高也会出现吞吐量不足。' },
    ],
    relatedArticleSlugs: ['what-is-ping-and-airport-latency', 'jitter-vs-packet-loss'],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'jitter',
    section: 'speed',
    title: '网络抖动（Jitter）测试与稳定性影响分析 - TIZICE',
    h1: '网络抖动（Jitter）：比平均延迟更隐蔽的卡顿来源',
    description: '依据 RFC 3393 解释网络抖动定义，说明高抖动如何导致语音断续、游戏瞬移和 TCP 吞吐波动。',
    eyebrow: 'STABILITY / JITTER',
    directAnswer: '网络抖动是连续数据包延迟的变化幅度。即使平均延迟只有 50ms，如果抖动超过 30ms，实时语音、会议与交互式操作依然会明显卡顿。',
    keyPoints: [
      { title: '抖动的成因', body: '晚高峰路由队列排队、出口链路拥塞、本地 Wi-Fi 干扰或中转服务器 CPU 过载都会引发抖动。' },
      { title: '观察分位数而非均值', body: '在测试报告中同时观察 P50、P95 延迟与抖动值，比单看平均 Ping 更能发现链路隐患。' },
    ],
    relatedArticleSlugs: ['jitter-vs-packet-loss', 'how-to-test-airport-stability'],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'packet-loss',
    section: 'speed',
    title: '丢包率测试：TCP 重传、断流与晚高峰排查 - TIZICE',
    h1: '丢包率测试：为什么 2% 的丢包就足以拖垮网速',
    description: '解析网络丢包率的测量方式，说明丢包如何触发 TCP 拥塞控制降速，并对比 TCP 与 UDP/QUIC 协议在丢包环境下的表现。',
    eyebrow: 'STABILITY / PACKET LOSS',
    directAnswer: '在长距离跨境链路中，哪怕 1%–3% 的持续丢包也会触发 TCP 拥塞控制算法大幅收缩发送窗口，导致下载速度骤降和页面超时。',
    keyPoints: [
      { title: '区分偶发与持续丢包', body: '单次探测丢包可能由节点限速 ICMP 引起，需结合连续多轮 TCP/HTTP 探测判断真实丢包。' },
      { title: '协议抗丢包差异', body: '传统 TCP 在高丢包下退避明显，基于 UDP/QUIC 的 Hysteria2 等协议在弱网下能维持更高吞吐，但需注意运营商 QoS 限制。' },
    ],
    relatedArticleSlugs: ['jitter-vs-packet-loss', 'why-airport-speed-varies-by-time'],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'stability',
    section: 'speed',
    title: '机场稳定性测试：长连接、多时段与成功率评估 - TIZICE',
    h1: '机场稳定性测试：如何超越单次测速评估长期可靠性',
    description: '建立机场稳定性测试框架，涵盖连接成功率、晚高峰衰减率、连续采样抖动与多日趋势记录。',
    eyebrow: 'STABILITY / FRAMEWORK',
    directAnswer: '真正的稳定性测试至少应覆盖白天平峰与晚高峰两个时段，连续多日记录连接成功率、抖动与丢包率，而不是凭一次峰值测速下结论。',
    keyPoints: [
      { title: '连接成功率', body: '统计节点在连续探测中的可连通比例，识别频繁离线或短时断流的节点。' },
      { title: '时段衰减对比', body: '将 20:00–23:00 晚高峰数据与上午平峰数据对比，计算带宽保持率与延迟增幅。' },
      { title: '长期可追溯记录', body: '稳定与否是时间维度指标，必须通过历史测试记录持续追踪。' },
    ],
    relatedArticleSlugs: ['how-to-test-airport-stability', 'peak-hours-airport-speed-guide'],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'peak-hours',
    section: 'speed',
    title: '机场晚高峰速度测试：20:00–23:00 拥堵识别指南 - TIZICE',
    h1: '机场晚高峰速度：如何判断节点在高峰期是否掉速',
    description: '分析晚高峰国际出口拥堵原因，说明不同线路（直连、中转、专线）在 20:00–23:00 的典型表现差异与测试方法。',
    eyebrow: 'STABILITY / PEAK HOURS',
    directAnswer: '晚高峰（通常为北京时间 20:00 至 23:00）是检验机场真实承载能力的试金石，普通公网直连最易在此期间出现高丢包与降速。',
    keyPoints: [
      { title: '拥堵发生的位置', body: '拥堵可能发生在国内运营商国际出口、中转机房带宽上限或落地机房共享端口。' },
      { title: '晚高峰实测建议', body: '建议在 20:30、21:30、22:30 三个时间点分别采样，并记录同一节点的平峰基线作为参照。' },
    ],
    relatedArticleSlugs: ['peak-hours-airport-speed-guide', 'why-airport-speed-varies-by-time'],
    updatedAt: '2026-11-29',
  },
];

export const ROUTE_TOPICS: TopicPageData[] = [
  {
    slug: 'relay',
    section: 'routes',
    title: '中转机场测速与原理：公网中转如何改善稳定性 - TIZICE',
    h1: '中转机场测速：国内入口转发架构的性能特征',
    description: '解释中转机场的工作原理，分析国内中转入口如何优化运营商路由，以及中转带宽成本与共享负载对测速的影响。',
    eyebrow: 'ROUTES / RELAY',
    directAnswer: '中转机场通过国内服务器接收用户流量再转发至海外落地节点，通常能显著改善跨境路由质量，但实际表现取决于入口带宽余量与跨网质量。',
    keyPoints: [
      { title: '核心优势', body: '规避家庭宽带直连海外时的劣化路由，降低跨网丢包并提升连接成功率。' },
      { title: '潜在瓶颈', body: '若中转入口带宽超售或遭遇攻击，所有经由该入口的节点会同时降速。' },
    ],
    relatedArticleSlugs: ['relay-vs-direct-airport', 'airport-route-testing-metrics'],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'bgp',
    section: 'routes',
    title: 'BGP 机场测试与原理：多线智能选路解析 - TIZICE',
    h1: 'BGP 机场测试：理解多线 BGP 入口的实际价值',
    description: '依据 BGP-4 协议说明多线 BGP 机房的路由优势，解释三网用户访问同一 BGP 入口时的延迟与稳定性表现。',
    eyebrow: 'ROUTES / BGP',
    directAnswer: 'BGP 入口通过边界网关协议接入多家运营商，能根据用户本地网络自动选择更优接入路径，减少电信、联通、移动跨网访问的延迟与丢包。',
    keyPoints: [
      { title: '三网兼容更均衡', body: '相比单线机房，优质多线 BGP 能同时照顾电信、联通与移动用户。' },
      { title: '并非免拥堵保证', body: 'BGP 解决的是入口接入路由，若跨境段仍走普通公网，晚高峰依然可能受国际出口波动影响。' },
    ],
    relatedArticleSlugs: ['what-is-bgp-airport', 'airport-route-testing-metrics'],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'direct',
    section: 'routes',
    title: '直连机场测速：成本优势与晚高峰波动风险 - TIZICE',
    h1: '直连机场测速：如何客观看待直连线路的适用场景',
    description: '分析直连机场的路由特征、不同运营商对直连线路的敏感度以及直连节点在平峰与晚高峰的性能差异。',
    eyebrow: 'ROUTES / DIRECT',
    directAnswer: '直连线路从本地宽带直接连接海外落地服务器，成本较低，但高度依赖本地运营商的国际出口质量，晚高峰波动和阻断风险通常高于中转与专线。',
    keyPoints: [
      { title: '运营商差异极大', body: '部分运营商（如联通或优化路由）在特定直连机房表现尚可，但电信普通 163 线路晚高峰常出现高丢包。' },
      { title: '适用定位', body: '适合作为低预算备用节点或非高峰时段使用，不建议作为高稳定性刚需的唯一主力。' },
    ],
    relatedArticleSlugs: ['relay-vs-direct-airport', 'peak-hours-airport-speed-guide'],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'iplc-iepl',
    section: 'routes',
    title: 'IPLC 与 IEPL 线路测试：跨境专线架构对比 - TIZICE',
    h1: 'IPLC 与 IEPL 线路测试：专线延迟与稳定性解析',
    description: '对比 IPLC 与 IEPL 跨境专线的技术差异、延迟优势与成本结构，说明如何辨别宣传中的“专线”是否名副其实。',
    eyebrow: 'ROUTES / IPLC & IEPL',
    directAnswer: 'IPLC（国际私有租用线路）与 IEPL（国际以太网专线）均为端到端跨境专用传输链路，不经公网国际出口拥堵段，因此延迟更低、晚高峰稳定性更强，但带宽成本显著高于普通线路。',
    keyPoints: [
      { title: 'IPLC 与 IEPL 的区别', body: 'IPLC 多基于传统 SDH/TDM 时分复用电路，IEPL 基于以太网透传架构，现代商业专线中 IEPL 更为常见。' },
      { title: '如何核验真实性', body: '专线延迟通常接近地理光速下限且晚高峰抖动极小；但用户端无法仅凭宣传文案确认，需结合长期晚高峰实测观察。' },
    ],
    relatedArticleSlugs: ['iplc-vs-iepl-difference', 'airport-route-testing-metrics'],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'comparison',
    section: 'routes',
    title: '机场线路对比：直连、公网中转、BGP 与 IPLC/IEPL - TIZICE',
    h1: '机场线路对比：四类常见架构的延迟、稳定性与成本',
    description: '系统对比直连、公网中转、BGP 多线与 IPLC/IEPL 专线在延迟、晚高峰稳定性、抗波动能力和价格区间的综合差异。',
    eyebrow: 'ROUTES / COMPARISON',
    directAnswer: '从稳定性与成本综合排序，通常为 IPLC/IEPL 专线 > 优质 BGP 中转 > 普通公网中转 > 普通直连，但实际体验仍取决于服务商带宽冗余与超售控制。',
    keyPoints: [
      { title: '不要唯线路名论', body: '严重超售的“专线”在晚高峰同样会拥堵，而冗余充足的优质中转也能提供稳定体验。' },
      { title: '按需匹配预算', body: '日常轻度浏览可选择性价比中转，远程办公与低延迟需求优先考虑稳定中转或专线。' },
    ],
    comparisonRows: [
      { metric: '直连线路', detail: '本地直连海外落地', impact: '成本最低，但受国际出口拥堵影响最大' },
      { metric: '公网中转', detail: '国内服务器公网转发至海外', impact: '改善接入路由，性价比较高' },
      { metric: 'BGP 多线中转', detail: '多线 BGP 入口智能选路转发', impact: '三网均衡性好，跨网延迟更可控' },
      { metric: 'IPLC / IEPL 专线', detail: '点对点跨境专用传输链路', impact: '延迟低、晚高峰最稳，单位流量成本最高' },
    ],
    relatedArticleSlugs: ['relay-vs-direct-airport', 'iplc-vs-iepl-difference', 'what-is-bgp-airport'],
    updatedAt: '2026-11-29',
  },
];

export const IP_TOPICS: TopicPageData[] = [
  {
    slug: 'native',
    section: 'ip',
    title: '原生 IP 测试：定义、识别方法与常见误区 - TIZICE',
    h1: '原生 IP 测试：如何准确理解“原生 IP”与广播 IP',
    description: '解释原生 IP 与广播 IP 的区别，说明 WHOIS 注册地与实际使用地一致性的核验方法及流媒体风控关系。',
    eyebrow: 'IP / NATIVE IP',
    directAnswer: '原生 IP 指 IP 地址在区域互联网注册机构（RIR）的注册国家/地区与当前机房实际使用地一致；它有助于减少部分服务的地区误判，但不等同于住宅宽带 IP。',
    keyPoints: [
      { title: '原生 IP vs 广播 IP', body: '广播 IP 是将其他地区注册的 IP 段通过 BGP 广播到当前机房使用，常导致部分网站识别地区与节点标称不符。' },
      { title: '核验局限性', body: '仅看某一家 IP 地理位置数据库并不可靠，应结合 WHOIS/RDAP、ASN 归属与多库交叉比对。' },
    ],
    relatedArticleSlugs: ['native-ip-vs-home-broadband-ip', 'how-to-identify-residential-ip'],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'home-broadband',
    section: 'ip',
    title: '家宽 IP 测试：真实家庭宽带与机房双 ISP 区别 - TIZICE',
    h1: '家宽 IP 测试：不要仅凭地理库认定家宽属性',
    description: '剖析家宽 IP 的技术特征，说明如何通过 ASN 类型、反向 DNS（rDNS）与运营商归属辨别真实家宽与机房 IP。',
    eyebrow: 'IP / HOME BROADBAND',
    directAnswer: '不能仅凭地理位置数据库将某个 IP 标注为 ISP 就认定它属于真实家庭宽带；真实家宽通常归属于面向个人消费者的本地宽带运营商 ASN，且常见动态分配与消费级 rDNS 特征。',
    keyPoints: [
      { title: '双 ISP 机房 IP 不等于真实家宽', body: '部分数据中心租用运营商 IP 段并托管在机房中，虽然在部分数据库显示为 ISP，但仍属于机房托管环境。' },
      { title: '客观核验原则', body: '在缺乏运营商级证明的情况下，测评报告应客观记录 ASN 编号、组织名称与数据库分类，避免武断宣称“100% 真实家宽”。' },
    ],
    relatedArticleSlugs: ['native-ip-vs-home-broadband-ip', 'how-to-identify-residential-ip'],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'residential',
    section: 'ip',
    title: '住宅 IP 识别与测试指南：ASN、风控与局限性 - TIZICE',
    h1: '住宅 IP 测试：识别维度与常见宣传话术辨析',
    description: '讲解住宅 IP 的核心识别维度，说明为何多个 IP 风险库结果可能相互矛盾，以及普通用户如何理性看待住宅 IP 需求。',
    eyebrow: 'IP / RESIDENTIAL',
    directAnswer: '住宅 IP 的判断需要综合 ASN 类型、IP 段分配记录、使用历史与多方信誉库交叉验证；单一“纯净度评分”工具不能作为绝对结论。',
    keyPoints: [
      { title: '多库交叉核验', body: '不同风控数据库更新周期与判定模型不同，同一 IP 在不同平台可能呈现完全不同的风险等级。' },
      { title: '共享代理的污染风险', body: '即便起始为住宅段，若被大量代理用户高并发共用，同样会触发目标网站风控验证。' },
    ],
    relatedArticleSlugs: ['how-to-identify-residential-ip', 'native-ip-vs-home-broadband-ip'],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'asn',
    section: 'ip',
    title: 'ASN 查询指南：识别 IP 运营商与机房归属 - TIZICE',
    h1: 'ASN 查询：通过自治系统号看懂节点背后的网络归属',
    description: '介绍自治系统号（ASN）的基本概念，演示如何通过公开 RDAP/BGP 数据库查询节点所属运营商或数据中心。',
    eyebrow: 'IP / ASN',
    directAnswer: 'ASN（自治系统号）是互联网上独立路由域的唯一编号。查询节点出口 IP 的 ASN，可以快速判断它归属于大型云厂商、普通托管机房还是消费级宽带运营商。',
    keyPoints: [
      { title: '常见 ASN 分类', body: '主要分为 Hosting（数据中心/云厂商）、ISP（宽带接入商）、Business（企业专线）与 Education（教育科研网）。' },
      { title: '公开查询途径', body: '可通过 APNIC/ARIN/RIPE 官方 RDAP 接口或公开 BGP 路由查看器核对 ASN 组织名称与宣告前缀。' },
    ],
    relatedArticleSlugs: ['how-to-identify-residential-ip', 'native-ip-vs-home-broadband-ip'],
    updatedAt: '2026-11-29',
  },
];

export function getTopicBySlug(section: 'speed' | 'routes' | 'ip', slug: string): TopicPageData | undefined {
  const map = {
    speed: SPEED_TOPICS,
    routes: ROUTE_TOPICS,
    ip: IP_TOPICS,
  };
  return map[section].find((t) => t.slug === slug);
}
