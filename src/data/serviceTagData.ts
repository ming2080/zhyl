import type { ServiceTagItem } from './serviceData';

// 服务人员标签状态筛选项（筛选下拉由数据层驱动，状态口径只改这里）
export const SERVICE_TAG_STATUS_OPTIONS = [
  { value: '启用', label: '启用', enabled: true },
  { value: '禁用', label: '禁用', enabled: false },
] as const;

export type ServiceTagStatusFilter = '' | (typeof SERVICE_TAG_STATUS_OPTIONS)[number]['value'];

// 新增 / 编辑标签时写入的更新人与更新时间（与原页面口径一致，集中维护）
export const SERVICE_TAG_CURRENT_UPDATER = '当前管理员';
export const SERVICE_TAG_UPDATE_TIME = '2026-09-19 16:30:00';

export interface ServiceTagSummary {
  total: number;
  enabledCount: number;
  disabledCount: number;
  totalStaffCount: number;
}

// 汇总全部由标签列表派生，增删改 / 启停切换后随之联动
export const summarizeServiceTags = (tags: ServiceTagItem[]): ServiceTagSummary => ({
  total: tags.length,
  enabledCount: tags.filter((tag) => tag.enabled).length,
  disabledCount: tags.filter((tag) => !tag.enabled).length,
  totalStaffCount: tags.reduce((sum, tag) => sum + tag.staffCount, 0),
});

// 更新日期筛选的起止边界由现有数据推导，不再写死日期
export const getServiceTagDateRange = (
  tags: ServiceTagItem[]
): { minDate?: string; maxDate?: string } => {
  if (tags.length === 0) return {};
  const dates = tags.map((tag) => tag.lastUpdateTime.slice(0, 10)).sort();
  return { minDate: dates[0], maxDate: dates[dates.length - 1] };
};

// 状态筛选值与标签启用状态的对应关系
export const matchesServiceTagStatus = (
  tag: ServiceTagItem,
  statusFilter: ServiceTagStatusFilter
): boolean => {
  if (!statusFilter) return true;
  const option = SERVICE_TAG_STATUS_OPTIONS.find((item) => item.value === statusFilter);
  return option ? tag.enabled === option.enabled : true;
};
