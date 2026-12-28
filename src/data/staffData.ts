import type { StaffFilterState, StaffMember, StaffStatusSummary } from '../types';

// 护工人员库筛选选项（与 StaffMember 类型中的字面量保持一致）
export const STAFF_SERVICE_TYPES: StaffMember['serviceType'][] = [
  '家政护理',
  '康复理疗',
  '上门体检',
  '适老改造',
];

export const STAFF_STATUS_OPTIONS: StaffMember['status'][] = [
  '服务中',
  '空闲接单',
  '轮休',
];

// 在岗状态徽章样式（由数据层统一维护，组件只查表）
export const STAFF_STATUS_BADGE_STYLES: Record<StaffMember['status'], string> = {
  '服务中': 'bg-blue-50 text-blue-700 border-blue-200',
  '空闲接单': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  '轮休': 'bg-gray-100 text-gray-600 border-gray-200',
};

// 汇总条卡片定义：标题、取值键、数值后缀
export const STAFF_SUMMARY_CARDS: {
  key: keyof StaffStatusSummary;
  label: string;
  suffix: string;
}[] = [
  { key: 'total', label: '在册人员', suffix: '名' },
  { key: 'serving', label: '服务中', suffix: '名' },
  { key: 'idle', label: '空闲接单', suffix: '名' },
  { key: 'resting', label: '轮休', suffix: '名' },
  { key: 'totalMonthlyOrders', label: '9月累计工单', suffix: '单' },
  { key: 'avgSatisfactionRate', label: '长者平均好评率', suffix: '' },
];

// 由人员列表实时汇总统计：切换任意护工状态后汇总条随之联动
export function getStaffStatusSummary(list: StaffMember[]): StaffStatusSummary {
  const serving = list.filter((s) => s.status === '服务中').length;
  const idle = list.filter((s) => s.status === '空闲接单').length;
  const resting = list.filter((s) => s.status === '轮休').length;
  const totalMonthlyOrders = list.reduce((sum, s) => sum + s.monthlyOrders, 0);
  const avgSatisfactionRate =
    list.length === 0
      ? '—'
      : `${(
          list.reduce((sum, s) => sum + parseFloat(s.satisfactionRate), 0) /
          list.length
        ).toFixed(1)}%`;

  return {
    total: list.length,
    serving,
    idle,
    resting,
    totalMonthlyOrders,
    avgSatisfactionRate,
  };
}

// 最新履约日期的实际边界，由人员数据推导（不再在页面写死日期范围）
export function getStaffDateBounds(
  list: StaffMember[],
): { min: string; max: string } | null {
  if (list.length === 0) return null;
  const dates = list.map((s) => s.latestServiceDate).sort();
  return { min: dates[0], max: dates[dates.length - 1] };
}

// 默认筛选：类别/状态不限、关键字为空、日期区间覆盖全部履约日期
export function createDefaultStaffFilter(list: StaffMember[]): StaffFilterState {
  const bounds = getStaffDateBounds(list);
  return {
    serviceType: 'all',
    status: 'all',
    query: '',
    dateFrom: bounds?.min ?? '',
    dateTo: bounds?.max ?? '',
  };
}

// 当前筛选是否偏离默认值（用于显示重置入口）
export function isStaffFilterActive(
  filter: StaffFilterState,
  defaults: StaffFilterState,
): boolean {
  return (
    filter.serviceType !== defaults.serviceType ||
    filter.status !== defaults.status ||
    filter.query.trim() !== '' ||
    filter.dateFrom !== defaults.dateFrom ||
    filter.dateTo !== defaults.dateTo
  );
}

// 按类别/状态/关键字/最新履约日期区间过滤，并按最新履约日期降序排列
export function filterStaffMembers(
  list: StaffMember[],
  filter: StaffFilterState,
): StaffMember[] {
  const q = filter.query.trim().toLowerCase();
  return list
    .filter((s) => {
      if (filter.serviceType !== 'all' && s.serviceType !== filter.serviceType) return false;
      if (filter.status !== 'all' && s.status !== filter.status) return false;
      if (filter.dateFrom && s.latestServiceDate < filter.dateFrom) return false;
      if (filter.dateTo && s.latestServiceDate > filter.dateTo) return false;
      if (
        q &&
        !s.name.toLowerCase().includes(q) &&
        !s.staffNo.toLowerCase().includes(q) &&
        !s.title.toLowerCase().includes(q) &&
        !s.certificate.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => b.latestServiceDate.localeCompare(a.latestServiceDate));
}

// 排序提示文案：日期范围取数据实际边界
export function getStaffSortRangeLabel(list: StaffMember[]): string {
  const bounds = getStaffDateBounds(list);
  if (!bounds) return '按最新履约时间降序';
  return `按最新履约时间降序 (${bounds.max} 至 ${bounds.min})`;
}
