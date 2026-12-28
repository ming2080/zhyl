import React from 'react';
import type { AppointmentSummary } from '../types';
import { APPOINTMENT_SUMMARY_CARDS } from '../data/appointmentData';

interface AppointmentSummaryStripProps {
  // 汇总口径为当前筛选结果，筛选或流转状态后随之联动
  summary: AppointmentSummary;
  // 汇总口径说明（当日排班 / 筛选结果 / 全部排班），由页面按当前口径推导
  note: string;
}

// 预约看板汇总条：卡片定义由数据层维护，数值随筛选结果实时推导
export const AppointmentSummaryStrip: React.FC<AppointmentSummaryStripProps> = ({
  summary,
  note,
}) => (
  <div className="pt-5">
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {APPOINTMENT_SUMMARY_CARDS.map((card) => (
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
    <p className="text-[11px] text-gray-400 mt-2">{note}</p>
  </div>
);
