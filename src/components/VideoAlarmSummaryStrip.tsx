import React from 'react';
import type { AlarmSummary } from '../types';
import { ALARM_SUMMARY_CARDS } from '../data/videoMonitoringData';

// 安防告警汇总条：数值由筛选后列表推导，筛选/复核后实时联动
export const VideoAlarmSummaryStrip: React.FC<{ summary: AlarmSummary }> = ({ summary }) => (
  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 pt-5">
    {ALARM_SUMMARY_CARDS.map((card) => (
      <div key={card.key} className="bg-gray-50/80 border border-gray-100 rounded-lg px-3.5 py-3">
        <div className="text-[11px] text-gray-500">{card.label}</div>
        <div className="text-lg font-bold text-gray-800 mt-0.5">
          {summary[card.key]}
          {card.suffix && <span className="text-xs font-medium text-gray-500 ml-0.5">{card.suffix}</span>}
        </div>
      </div>
    ))}
  </div>
);
