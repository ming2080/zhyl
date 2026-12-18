import React from 'react';
import type { CareOrderSummary } from '../data/careOrderData';

// 关怀工单汇总条：数值全部由数据层派生，随筛选与状态流转联动
export const CareOrderSummaryStrip: React.FC<{ summary: CareOrderSummary }> = ({ summary }) => {
  const items = [
    { label: '筛选工单', value: `${summary.total} 笔`, accent: 'text-gray-800' },
    { label: '待响应', value: `${summary.pendingCount} 笔`, accent: 'text-rose-600' },
    { label: '服务中', value: `${summary.inServiceCount} 笔`, accent: 'text-[#10b981]' },
    { label: '已完成', value: `${summary.completedCount} 笔`, accent: 'text-amber-600' },
    { label: '工单金额', value: `¥${summary.totalPrice.toLocaleString()}`, accent: 'text-gray-800' },
    { label: '补贴抵扣', value: `-¥${summary.totalSubsidy.toLocaleString()}`, accent: 'text-emerald-600' },
    { label: '长者自付', value: `¥${summary.totalSelfPay.toLocaleString()}`, accent: 'text-gray-800' },
    {
      label: '平均评分',
      value: summary.avgRating === null ? '暂无评价' : `${summary.avgRating.toFixed(1)} 星`,
      accent: 'text-amber-600',
    },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-emerald-50/50 rounded-xl px-3.5 py-3 border border-emerald-100/70"
        >
          <div className="text-gray-500">{item.label}</div>
          <div className={`mt-1 text-base font-semibold leading-none ${item.accent}`}>
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
};
