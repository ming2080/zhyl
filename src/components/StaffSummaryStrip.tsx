import React from 'react';
import type { StaffStatusSummary } from '../types';
import { STAFF_SUMMARY_CARDS } from '../data/staffData';

interface StaffSummaryStripProps {
  // 汇总口径为当前筛选结果，筛选或切换状态后随之联动
  summary: StaffStatusSummary;
  totalCount: number;
  isFiltered: boolean;
}

// 护工人员库汇总条：卡片定义由数据层维护，数值随筛选结果实时推导
export const StaffSummaryStrip: React.FC<StaffSummaryStripProps> = ({
  summary,
  totalCount,
  isFiltered,
}) => (
  <div className="pt-5">
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {STAFF_SUMMARY_CARDS.map((card) => (
        <div
          key={card.key}
          className="bg-gray-50/80 border border-gray-100 rounded-lg px-3.5 py-3"
        >
          <div className="text-[11px] text-gray-500">{card.label}</div>
          <div className="text-lg font-bold text-gray-800 mt-0.5">
            {summary[card.key]}
            {card.suffix && (
              <span className="text-xs font-medium text-gray-500 ml-0.5">{card.suffix}</span>
            )}
          </div>
        </div>
      ))}
    </div>
    <p className="text-[11px] text-gray-400 mt-2">
      {isFiltered
        ? `汇总为当前筛选结果（${summary.total} 名），在册共 ${totalCount} 名`
        : `汇总为全部在册人员（${totalCount} 名），筛选后随结果联动`}
    </p>
  </div>
);
