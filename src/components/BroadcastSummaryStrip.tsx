import React from 'react';
import type { BroadcastSummary } from '../data/broadcastData';

// 消息群发汇总条：数值全部由消息数据层派生，增删改后随之联动
export const BroadcastSummaryStrip: React.FC<{ summary: BroadcastSummary }> = ({ summary }) => {
  const items = [
    { label: '消息总数', value: summary.total, accent: 'text-gray-800' },
    { label: '待发送', value: summary.pendingCount, accent: 'text-amber-500' },
    { label: '发送中', value: summary.sendingCount, accent: 'text-cyan-500' },
    { label: '已发送', value: summary.sentCount, accent: 'text-[#10b981]' },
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
