import React from 'react';
import type { ServiceTagSummary } from '../../data/serviceTagData';

// 服务人员标签汇总条：数值全部由标签数据层派生，增删改 / 启停后随之联动
export const ServiceTagSummaryStrip: React.FC<{ summary: ServiceTagSummary }> = ({ summary }) => {
  const items = [
    { label: '标签总数', value: summary.total, accent: 'text-gray-800' },
    { label: '启用中', value: summary.enabledCount, accent: 'text-[#10b981]' },
    { label: '已禁用', value: summary.disabledCount, accent: 'text-gray-400' },
    { label: '关联服务人员总数', value: summary.totalStaffCount, accent: 'text-gray-800' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
        >
          <div className="text-gray-500">{item.label}</div>
          <div className={`mt-1 text-lg font-semibold leading-none ${item.accent}`}>
            {item.value.toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
};
