import type { CareOrder, CareOrderCategory, CareOrderStatus } from '../types';

// 关怀服务工单数据层：筛选选项、状态流转与汇总口径统一在此维护，页面只负责渲染与交互
export const CARE_ORDER_CATEGORIES: CareOrderCategory[] = [
  '康复理疗',
  '家政护理',
  '上门体检',
  '应急关怀',
];

export const CARE_ORDER_STATUSES: CareOrderStatus[] = ['已完成', '服务中', '待响应'];

// 工单状态流转顺序：待响应 → 服务中 → 已完成 → 待响应（演示环境可循环流转）
export const NEXT_CARE_ORDER_STATUS: Record<CareOrderStatus, CareOrderStatus> = {
  待响应: '服务中',
  服务中: '已完成',
  已完成: '待响应',
};

export interface CareOrderSummary {
  total: number;
  pendingCount: number;
  inServiceCount: number;
  completedCount: number;
  totalPrice: number;
  totalSubsidy: number;
  /** 长者自付 = 工单金额 - 补贴抵扣 */
  totalSelfPay: number;
  /** 有评价工单的平均评分，无评价时为 null */
  avgRating: number | null;
}

// 汇总随当前筛选结果联动：状态分布、金额、补贴与评分全部由工单数据派生
export const summarizeCareOrders = (orders: CareOrder[]): CareOrderSummary => {
  const rated = orders.filter((ord) => typeof ord.rating === 'number');
  const totalPrice = orders.reduce((sum, ord) => sum + ord.price, 0);
  const totalSubsidy = orders.reduce((sum, ord) => sum + ord.subsidyAmount, 0);
  return {
    total: orders.length,
    pendingCount: orders.filter((ord) => ord.status === '待响应').length,
    inServiceCount: orders.filter((ord) => ord.status === '服务中').length,
    completedCount: orders.filter((ord) => ord.status === '已完成').length,
    totalPrice,
    totalSubsidy,
    totalSelfPay: totalPrice - totalSubsidy,
    avgRating:
      rated.length > 0
        ? rated.reduce((sum, ord) => sum + (ord.rating ?? 0), 0) / rated.length
        : null,
  };
};

// 派单日期边界由工单数据推导，供日期筛选的 min/max 与排序说明文案使用
export const careOrderDateBounds = (
  orders: CareOrder[],
): { earliest: string; latest: string } | null => {
  if (orders.length === 0) return null;
  const dates = orders.map((ord) => ord.orderTime.slice(0, 10)).sort();
  return { earliest: dates[0], latest: dates[dates.length - 1] };
};
