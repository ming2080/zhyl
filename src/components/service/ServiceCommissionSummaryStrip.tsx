import React from 'react';
import type { CommissionSummary } from '../../data/serviceCommissionData';

// 佣金记录汇总条：数值全部由数据层派生，随筛选、勾选与结算联动
export const ServiceCommissionSummaryStrip: React.FC<{
  summary: CommissionSummary;
  selectedCount: number;
}> = ({ summary, selectedCount }) => {
  const money = (value: number) => `¥${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const items = [
    { label: '筛选记录', value: `${summary.total} 笔`, accent: 'text-gray-800' },
    { label: '已结算', value: `${summary.settledCount} 笔`, accent: 'text-[#10b981]' },
    { label: '结算中', value: `${summary.settlingCount} 笔`, accent: 'text-blue-600' },
    { label: '待结算', value: `${summary.pendingCount} 笔`, accent: 'text-amber-600' },
    { label: '实付款合计', value: money(summary.totalActualAmount), accent: 'text-gray-800' },
    { label: '佣金合计', value: money(summary.totalCommissionAmount), accent: 'text-emerald-600' },
    { label: '未结算佣金', value: money(summary.unsettledCommissionAmount), accent: 'text-amber-600' },
    {
      label: `已勾选 ${selectedCount} 笔`,
      value: money(summary.selectedCommissionAmount),
      accent: 'text-gray-800',
    },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-white rounded-xl px-3.5 py-3 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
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
