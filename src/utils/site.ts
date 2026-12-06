export const SITE = {
  url: 'https://tizice.homes',
  brand: 'TIZICE',
  brandZh: '梯子测评',
  subtitle: 'INDEPENDENT NETWORK REVIEWS',
  slogan: '选择之前，先了解真实表现与性价比。',
  defaultTitle: '机场推荐｜2026稳定机场、性价比机场与选择指南 - TIZICE',
  defaultDescription:
    '2026机场推荐指南，整理稳定机场与性价比机场品牌评测、套餐价格、流量规则、线路类型分析与客户端兼容信息，涵盖Clash、小火箭、Windows、Mac、Android及iOS客户端，帮助用户了解机场选择标准与使用场景。',
  lang: 'zh-CN',
  ogImage: '/images/og-default.svg',
  email: 'editorial@tizice.homes',
} as const;

export const PRIMARY_NAV = [
  { label: '首页', href: '/' },
  { label: '机场排名', href: '/brands/' },
  { label: '深度评测', href: '/guides/' },
  { label: '线路与 IP', href: '/routes/' },
  { label: '客户端', href: '/clients/' },
  { label: '测速方法', href: '/speed-test/' },
] as const;

export const SOURCE_TYPE_LABELS: Record<string, string> = {
  INDEPENDENT_TEST: '本站独立实测',
  PROVIDER_PUBLIC_INFO: '核验套餐与公开资料',
  THIRD_PARTY_PUBLIC: '第三方公开资料',
  EDITORIAL_ANALYSIS: '编辑深度分析',
  UNVERIFIED: '尚未核实信息',
};

export function canonicalUrl(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withSlash = clean.endsWith('/') ? clean : `${clean}/`;
  return new URL(withSlash, SITE.url).toString();
}

export function formatDate(dateStr: string): string {
  return dateStr;
}
