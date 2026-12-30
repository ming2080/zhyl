import React from 'react';
import type { WorkbenchSummary } from '../types';
import { WORKBENCH_SUMMARY_CARDS } from '../data/workbenchData';

interface WorkbenchSummaryStripProps {
  // 汇总数值由数据层按趋势、标签与排行明细推导
  summary: WorkbenchSummary;
  // 统计周期说明，由趋势数据首尾日期推导
  period: string;
}

// 工作台汇总条：卡片定义由数据层维护，数值随明细实时推导
export const WorkbenchSummaryStrip: React.FC<WorkbenchSummaryStripProps> = ({
  summary,
  period,
}) => (
  <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {WORKBENCH_SUMMARY_CARDS.map((card) => (
        <div
          key={card.key}
          className="bg-gray-50/80 border border-gray-100 rounded-lg px-3.5 py-3"
        >
          <div className="text-[11px] text-gray-500">{card.label}</div>
          <div className="text-lg font-bold text-gray-800 mt-0.5">
            {summary[card.key].toLocaleString()}
            {card.suffix && (
              <span className="text-xs font-medium text-gray-500 ml-0.5">
                {card.suffix}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
    <p className="text-[11px] text-gray-400 mt-2">
      汇总口径：用户趋势统计周期 {period}，标签与排行合计按当前明细推导
    </p>
  </div>
);
