export type SourceType =
  | 'INDEPENDENT_TEST'
  | 'PROVIDER_PUBLIC_INFO'
  | 'THIRD_PARTY_PUBLIC'
  | 'EDITORIAL_ANALYSIS'
  | 'UNVERIFIED';

export type ContentStatus = 'DRAFT' | 'REVIEW' | 'APPROVED' | 'PUBLISHED';

export interface BrandPlan {
  name: string;
  priceText: string;
  trafficText: string;
  billingCycle: string;
  unitCostText?: string;
  notes?: string;
}

export interface BrandRecord {
  rank: number;
  slug: string;
  name: string;
  englishName: string;
  logoText: string;
  summary: string;
  rankReason: string;
  officialUrl: string | null;
  affiliateUrl: string | null;
  couponCode: string | null;
  hasAffiliateRelation: boolean;
  plans: BrandPlan[];
  routeTypes: string[];
  ipTypes: string[];
  protocols: string[];
  clientCompatibility: string[];
  pros: string[];
  cons: string[];
  targetAudience: string[];
  dataSource: SourceType;
  dataSourceNote: string;
  lastVerifiedAt: string | null;
  contentStatus: ContentStatus;
}

/**
 * 机场品牌动态数据库（可无限扩展）。
 * 当前已录入首批 6 个品牌的基础套餐、优惠码与跳转链接，并按编辑综合性价比与定位排序。
 * 注：实测速度截图尚未由站长本地采样上传，页面中已明确标注“暂无公开实测截图”，不虚构测速数字。
 */
export const BRAND_DATABASE: BrandRecord[] = [
  {
    rank: 1,
    slug: 'guangnianti',
    name: '光年梯',
    englishName: 'GuangnianTi',
    logoText: '01',
    summary: '在同价位段给出最高月流量配额（折前 ¥18 / 120G），单位流量成本最低，适合作为日常主力高频使用。',
    rankReason: '综合排第一的核心原因很直接：折前 18 元就能拿到 120G 月流量，折合每 GB 仅 0.15 元，叠加优惠码 GNT80 后性价比在六家里断层领先，流量焦虑最小。',
    officialUrl: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
    affiliateUrl: 'https://gnt001.gntvipaff.cc/#/?code=FRrxGbbY',
    couponCode: 'GNT80',
    hasAffiliateRelation: true,
    plans: [
      {
        name: '基础月付套餐',
        priceText: '¥18（折前）',
        trafficText: '120 GB / 月',
        billingCycle: '月付',
        unitCostText: '约 ¥0.15 / GB',
        notes: '支持使用优惠码 GNT80',
      },
    ],
    routeTypes: ['详见服务商面板说明（待本地晚高峰实测核验）'],
    ipTypes: ['待本地实测核验'],
    protocols: ['主流订阅协议（以面板实际下发为准）'],
    clientCompatibility: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'sing-box'],
    pros: [
      '折前 18 元给到 120G 流量，是六家里单 GB 成本最低的方案。',
      '支持优惠码 GNT80，进一步降低月付试错门槛。',
      '120G 额度足够覆盖日常刷视频、查资料与 AI 工具高频使用。',
    ],
    cons: [
      '本站尚未完成三网晚高峰连续实测，具体峰值速度与抖动数据待后续补充。',
    ],
    targetAudience: ['预算 20 元以内但流量需求较大的主力用户', '经常看高清视频或重度使用 AI 工具的用户'],
    dataSource: 'PROVIDER_PUBLIC_INFO',
    dataSourceNote: '套餐价格、流量与优惠码由站长于 2026-11-29 录入核对；独立测速报告待补充。',
    lastVerifiedAt: '2026-11-29',
    contentStatus: 'PUBLISHED',
  },
  {
    rank: 2,
    slug: 'jilianyun',
    name: '极连云',
    englishName: 'JilianYun',
    logoText: '02',
    summary: '折前 ¥18 / 100G 月付档位，价格与流量配比均衡，配合优惠码 JLY888 适合作为稳定主力或第二主力。',
    rankReason: '排在第二位是因为它同样卡在 18 元这个黄金价格带，给了整整 100G 流量（约 0.18 元/GB），比光年梯略少 20G，但依然远超 15 元 50G 的入门档位，整体非常均衡。',
    officialUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    affiliateUrl: 'https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW',
    couponCode: 'JLY888',
    hasAffiliateRelation: true,
    plans: [
      {
        name: '标准月付套餐',
        priceText: '¥18（折前）',
        trafficText: '100 GB / 月',
        billingCycle: '月付',
        unitCostText: '约 ¥0.18 / GB',
        notes: '支持使用优惠码 JLY888',
      },
    ],
    routeTypes: ['详见服务商面板说明（待本地晚高峰实测核验）'],
    ipTypes: ['待本地实测核验'],
    protocols: ['主流订阅协议（以面板实际下发为准）'],
    clientCompatibility: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'sing-box'],
    pros: [
      '折前 18 元 100G，刚好满足绝大多数普通用户一个月的常规用量。',
      '配合优惠码 JLY888，月付上手压力小，适合先月付观察。',
    ],
    cons: [
      '同为 18 元档位，流量比光年梯少 20G。',
      '本站尚未录入三网晚高峰实测截图，需结合自身运营商月付实测。',
    ],
    targetAudience: ['每月用量在 60G–100G 之间的日常用户', '需要一个大流量主力备选的用户'],
    dataSource: 'PROVIDER_PUBLIC_INFO',
    dataSourceNote: '套餐价格、流量与优惠码由站长于 2026-11-29 录入核对；独立测速报告待补充。',
    lastVerifiedAt: '2026-11-29',
    contentStatus: 'PUBLISHED',
  },
  {
    rank: 3,
    slug: 'kuaili',
    name: '快狸',
    englishName: 'KuaiLi',
    logoText: '03',
    summary: '折前 ¥15 / 50G 轻量化入门方案，叠加优惠码 kl888 门槛更低，适合轻度浏览与主力容灾备用。',
    rankReason: '排在第三位是因为 15 元 50G 把起步门槛压得很低，对于只查资料、用 ChatGPT、不怎么看 4K 视频的人来说，没必要多花钱买用不完的流量，拿来做备用也很顺手。',
    officialUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    affiliateUrl: 'https://aolaiyun01.kuailiaff.com/#/?code=AFR8PsiY',
    couponCode: 'kl888',
    hasAffiliateRelation: true,
    plans: [
      {
        name: '轻量月付套餐',
        priceText: '¥15（折前）',
        trafficText: '50 GB / 月',
        billingCycle: '月付',
        unitCostText: '约 ¥0.30 / GB',
        notes: '支持使用优惠码 kl888',
      },
    ],
    routeTypes: ['详见服务商面板说明（待本地晚高峰实测核验）'],
    ipTypes: ['待本地实测核验'],
    protocols: ['主流订阅协议（以面板实际下发为准）'],
    clientCompatibility: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'sing-box'],
    pros: [
      '折前仅 15 元，叠加优惠码 kl888 后入手门槛低。',
      '50G 流量对于纯文字办公、代码检索和轻量日常完全够用。',
    ],
    cons: [
      '单 GB 成本（约 0.30 元/GB）高于 18 元百 G 档位，不适合重度影音下载。',
      '独立实测数据待补充。',
    ],
    targetAudience: ['轻度上网与 AI 办公用户', '已有主力机场、想配一个低价备用的用户'],
    dataSource: 'PROVIDER_PUBLIC_INFO',
    dataSourceNote: '套餐价格、流量与优惠码由站长于 2026-11-29 录入核对；独立测速报告待补充。',
    lastVerifiedAt: '2026-11-29',
    contentStatus: 'PUBLISHED',
  },
  {
    rank: 4,
    slug: 'sujie',
    name: '速界',
    englishName: 'SuJie',
    logoText: '04',
    summary: '同样定位折前 ¥15 / 50G 的小流量月付档位，支持优惠码 sujie888，适合多方案分散风险。',
    rankReason: '速界与快狸同属 15 元 50G 轻量级梯队，排在第四位主要作为轻量档的平行对照与分散容灾选择，方便用户在不同运营团队之间做双备选。',
    officialUrl: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
    affiliateUrl: 'https://pygllc.speedworldaff.cc/#/?code=7s0EsI7w',
    couponCode: 'sujie888',
    hasAffiliateRelation: true,
    plans: [
      {
        name: '入门月付套餐',
        priceText: '¥15（折前）',
        trafficText: '50 GB / 月',
        billingCycle: '月付',
        unitCostText: '约 ¥0.30 / GB',
        notes: '支持使用优惠码 sujie888',
      },
    ],
    routeTypes: ['详见服务商面板说明（待本地晚高峰实测核验）'],
    ipTypes: ['待本地实测核验'],
    protocols: ['主流订阅协议（以面板实际下发为准）'],
    clientCompatibility: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'sing-box'],
    pros: [
      '15 元低门槛月付，配合优惠码 sujie888 试错成本低。',
      '适合与前三位形成跨团队备用组合。',
    ],
    cons: [
      '50G 流量上限对视频重度用户偏紧。',
      '独立实测数据待补充。',
    ],
    targetAudience: ['需要第二备用方案的用户', '每月流量消耗在 50G 以内的轻度用户'],
    dataSource: 'PROVIDER_PUBLIC_INFO',
    dataSourceNote: '套餐价格、流量与优惠码由站长于 2026-11-29 录入核对；独立测速报告待补充。',
    lastVerifiedAt: '2026-11-29',
    contentStatus: 'PUBLISHED',
  },
  {
    rank: 5,
    slug: 'edgenova',
    name: '边缘节点',
    englishName: 'EdgeNova',
    logoText: '05',
    summary: '折前 ¥25 / 100G 的偏中高价位档位，支持优惠码 xk808，适合预算稍宽裕、想避开低价拥挤池的用户尝试。',
    rankReason: '边缘节点给到 100G 流量，但折前 25 元的定价比光年梯和极连云高出一截（约 0.25 元/GB），在未有晚高峰实测证明其线路显著领先前，综合性价比先放在第五位。',
    officialUrl: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
    affiliateUrl: 'https://wep.edgenovaaff.com/#/?code=4wmwcLDL',
    couponCode: 'xk808',
    hasAffiliateRelation: true,
    plans: [
      {
        name: '标准月付套餐',
        priceText: '¥25（折前）',
        trafficText: '100 GB / 月',
        billingCycle: '月付',
        unitCostText: '约 ¥0.25 / GB',
        notes: '支持使用优惠码 xk808',
      },
    ],
    routeTypes: ['详见服务商面板说明（待本地晚高峰实测核验）'],
    ipTypes: ['待本地实测核验'],
    protocols: ['主流订阅协议（以面板实际下发为准）'],
    clientCompatibility: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'sing-box'],
    pros: [
      '100G 流量配额充足，叠加优惠码 xk808 可降低首月成本。',
      '较高定价通常意味着用户池相对克制（仍需实测验证）。',
    ],
    cons: [
      '折前 25 元是六家中最贵的起步档位，对预算敏感用户不够友好。',
      '独立实测数据待补充。',
    ],
    targetAudience: ['预算在 25 元左右、愿意为差异化节点池做月付测试的用户'],
    dataSource: 'PROVIDER_PUBLIC_INFO',
    dataSourceNote: '套餐价格、流量与优惠码由站长于 2026-11-29 录入核对；独立测速报告待补充。',
    lastVerifiedAt: '2026-11-29',
    contentStatus: 'PUBLISHED',
  },
  {
    rank: 6,
    slug: 'kexinyun',
    name: '可信云',
    englishName: 'KexinYun',
    logoText: '06',
    summary: '折前 ¥15 / 60G 月付套餐，支持优惠码 kxy80，在 15 元档位多出 10G 缓冲流量，适合作为补充备选。',
    rankReason: '可信云在 15 元档位给了 60G（比 50G 档多 10G），纸面单价约 0.25 元/GB；目前排在第六位作为 15 元档的补充观察选项，待后续补齐三网实测后再动态调整。',
    officialUrl: 'https://everett7623.kosingaff.com/#/?code=4PQnpXx6',
    affiliateUrl: 'https://everett7623.kosingaff.com/#/?code=4PQnpXx6',
    couponCode: 'kxy80',
    hasAffiliateRelation: true,
    plans: [
      {
        name: '基础月付套餐',
        priceText: '¥15（折前）',
        trafficText: '60 GB / 月',
        billingCycle: '月付',
        unitCostText: '约 ¥0.25 / GB',
        notes: '支持使用优惠码 kxy80',
      },
    ],
    routeTypes: ['详见服务商面板说明（待本地晚高峰实测核验）'],
    ipTypes: ['待本地实测核验'],
    protocols: ['主流订阅协议（以面板实际下发为准）'],
    clientCompatibility: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'v2rayNG', 'sing-box'],
    pros: [
      '折前 15 元给到 60G，在低价档位多留了一点流量余量。',
      '支持优惠码 kxy80，月付尝试成本低。',
    ],
    cons: [
      '流量上限仍偏中轻度，且独立实测数据尚未补齐。',
    ],
    targetAudience: ['预算控制在 15 元以内、希望比 50G 多一点余量的轻度用户'],
    dataSource: 'PROVIDER_PUBLIC_INFO',
    dataSourceNote: '套餐价格、流量与优惠码由站长于 2026-11-29 录入核对；独立测速报告待补充。',
    lastVerifiedAt: '2026-11-29',
    contentStatus: 'PUBLISHED',
  },
];

export function getPublishedBrands(): BrandRecord[] {
  return BRAND_DATABASE.filter((b) => b.contentStatus === 'PUBLISHED').sort(
    (a, b) => a.rank - b.rank
  );
}

export function getFeaturedBrands(limit = 6): BrandRecord[] {
  return getPublishedBrands().slice(0, limit);
}

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return BRAND_DATABASE.find((b) => b.slug === slug && b.contentStatus === 'PUBLISHED');
}

export function generateBrandKeywordSuggestions(brandName: string): string[] {
  const suffixes = [
    '测速',
    '实测',
    '延迟',
    '速度',
    '稳定性',
    '晚高峰',
    '线路',
    '测试报告',
    'Clash 兼容',
    '小火箭兼容',
  ];
  return suffixes.map((s) => `${brandName} ${s}`);
}
