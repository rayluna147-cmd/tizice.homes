import type { ContentStatus, SourceType } from '../brands';

export interface TestReportRecord {
  id: string;
  brandSlug: string;
  brandName: string;
  testDate: string;
  region: string;
  isp: string;
  device: string;
  os: string;
  clientVersion: string;
  protocol: string;
  routeType: string;
  nodeName: string;
  downloadMbps: number;
  uploadMbps: number;
  pingMs: number;
  jitterMs: number;
  packetLossPct: number;
  sampleCount: number;
  timeWindow: string;
  methodology: string;
  dataSource: SourceType;
  limitations: string;
  comparableGroupId: string;
  contentStatus: ContentStatus;
}

/**
 * 独立实测报告数据库。
 * 说明：严禁编造任何测速数据。在尚未完成真实网络环境下的独立实测之前，公开报告列表为空。
 * 页面将明确展示“暂无公开实测记录”，并提供可复现的测试方法与字段规范。
 */
export const REPORT_DATABASE: TestReportRecord[] = [];

export const REPORT_FIELD_SPEC = [
  { field: 'brandName', label: '测试品牌', desc: '被测机场品牌名称及对应档案 slug。' },
  { field: 'testDate', label: '测试日期', desc: '精确到 YYYY-MM-DD 的实测执行日期。' },
  { field: 'region / isp', label: '测试地区与运营商', desc: '本地宽带所在城市及运营商（电信/联通/移动等）。' },
  { field: 'device / os', label: '测试设备与系统', desc: '硬件型号、网卡方式（有线优先）与操作系统版本。' },
  { field: 'clientVersion', label: '客户端及版本', desc: '实际运行的代理客户端与内核版本号。' },
  { field: 'protocol / routeType', label: '协议与线路类型', desc: '实际使用的传输协议与标称/核验线路架构。' },
  { field: 'downloadMbps / uploadMbps', label: '下载与上传速度', desc: '单线程与多线程实测吞吐量（Mbps）。' },
  { field: 'pingMs / jitterMs / packetLossPct', label: '延迟、抖动与丢包率', desc: 'TCP/HTTP 往返延迟、抖动均值与连续探测丢包率。' },
  { field: 'sampleCount / timeWindow', label: '样本数与测试时段', desc: '重复采样次数及是否覆盖晚高峰（20:00–23:00）。' },
  { field: 'limitations', label: '测试限制声明', desc: '明确指出本次测试的地域、运营商与时段局限性。' },
] as const;

export function getPublishedReports(): TestReportRecord[] {
  return REPORT_DATABASE.filter((r) => r.contentStatus === 'PUBLISHED');
}

export function getReportsByBrand(brandSlug: string): TestReportRecord[] {
  return getPublishedReports().filter((r) => r.brandSlug === brandSlug);
}

export function canCompareReports(reports: TestReportRecord[]): boolean {
  if (reports.length < 2) return false;
  const firstGroup = reports[0].comparableGroupId;
  return reports.every((r) => r.comparableGroupId === firstGroup);
}
