import React from 'react';
import type { CouponSummary } from '../types';

interface CouponSummaryStripProps {
  summary: CouponSummary;
  filteredCount: number;
}

export const CouponSummaryStrip: React.FC<CouponSummaryStripProps> = ({ summary, filteredCount }) => {
  const cards = [
    { label: '优惠券总数', value: summary.total, hint: `当前筛选 ${filteredCount} 张` },
    { label: '可领用', value: summary.claimable, hint: `已领完 ${summary.soldOut} 张` },
    { label: '已下架', value: summary.offline, hint: '批量操作可下架或恢复' },
    {
      label: '领取进度',
      value: `${summary.claimedCount}/${summary.totalCount}`,
      hint: `整体领取率 ${summary.claimRate}%`,
    },
  ];
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {cards.map((card) => (
        <div key={card.label} className="bg-white rounded-xl p-4 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
          <p className="text-gray-500">{card.label}</p>
          <p className="text-xl font-bold text-gray-800 font-mono mt-1">{card.value}</p>
          <p className="text-gray-400 mt-1">{card.hint}</p>
        </div>
      ))}
    </div>
  );
};
