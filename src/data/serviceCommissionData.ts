import type { ServiceCommissionItem } from './serviceData';

// 佣金记录数据层：筛选选项、服务类型归类与汇总口径统一在此维护
export type SettlementStatus = ServiceCommissionItem['settlementStatus'];

export const SETTLEMENT_STATUSES: SettlementStatus[] = ['结算中', '已结算', '待结算'];

// 服务类型按标题/服务项目关键词归类：选项与实际数据对齐，避免筛不出任何记录的空选项
export interface CommissionServiceType {
  label: string;
  keywords: string[];
}

export const COMMISSION_SERVICE_TYPES: CommissionServiceType[] = [
  { label: '康复理疗', keywords: ['康复理疗', '推拿'] },
  { label: '居家照护', keywords: ['照护', '助浴', '保洁'] },
  { label: '健康随访', keywords: ['陪诊', '随访'] },
  { label: '适老改造', keywords: ['扶手安装'] },
];

export const matchesCommissionServiceType = (
  item: ServiceCommissionItem,
  label: string,
): boolean => {
  const type = COMMISSION_SERVICE_TYPES.find((t) => t.label === label);
  if (!type) return true;
  return type.keywords.some(
    (keyword) => item.title.includes(keyword) || item.serviceItem.includes(keyword),
  );
};

export interface CommissionSummary {
  total: number;
  settledCount: number;
  settlingCount: number;
  pendingCount: number;
  totalActualAmount: number;
  totalCommissionAmount: number;
  /** 尚未结算（结算中 + 待结算）的佣金合计 */
  unsettledCommissionAmount: number;
  /** 当前勾选条目的佣金合计 */
  selectedCommissionAmount: number;
}

// 汇总随当前筛选结果与勾选状态联动，全部由佣金数据派生
export const summarizeCommissions = (
  items: ServiceCommissionItem[],
  selectedIds: string[],
): CommissionSummary => {
  const selected = new Set(selectedIds);
  return {
    total: items.length,
    settledCount: items.filter((item) => item.settlementStatus === '已结算').length,
    settlingCount: items.filter((item) => item.settlementStatus === '结算中').length,
    pendingCount: items.filter((item) => item.settlementStatus === '待结算').length,
    totalActualAmount: items.reduce((sum, item) => sum + item.actualAmount, 0),
    totalCommissionAmount: items.reduce((sum, item) => sum + item.commissionAmount, 0),
    unsettledCommissionAmount: items
      .filter((item) => item.settlementStatus !== '已结算')
      .reduce((sum, item) => sum + item.commissionAmount, 0),
    selectedCommissionAmount: items
      .filter((item) => selected.has(item.id))
      .reduce((sum, item) => sum + item.commissionAmount, 0),
  };
};

// 日期筛选边界由申请/结算时间推导，替代页面里写死的日期范围
export const commissionDateBounds = (
  items: ServiceCommissionItem[],
): { earliest: string; latest: string } | null => {
  if (items.length === 0) return null;
  const dates = items
    .flatMap((item) => [item.applyTime, item.settledTime ?? ''])
    .filter(Boolean)
    .map((time) => time.slice(0, 10))
    .sort();
  return { earliest: dates[0], latest: dates[dates.length - 1] };
};
