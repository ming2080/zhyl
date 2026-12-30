import React from 'react';
import type { ChatSummary } from '../types';
import { formatChatMoney } from '../data/messageChatData';

// 会话页汇总条：数值全部由数据层 summarizeChat 推导，随未读清除与筛选联动
export const MessageChatSummaryStrip: React.FC<{ summary: ChatSummary }> = ({ summary }) => {
  const items: { label: string; value: string }[] = [
    { label: '会话总数', value: String(summary.totalContacts) },
    { label: '当前筛选', value: String(summary.filteredContacts) },
    { label: '未读会话', value: String(summary.unreadContacts) },
    { label: '未读消息', value: String(summary.unreadMessages) },
    { label: '联系人累计订单', value: String(summary.totalOrders) },
    { label: '联系人累计消费（元）', value: formatChatMoney(summary.totalSpent) },
  ];

  return (
    <div className="mb-3 grid grid-cols-3 lg:grid-cols-6 gap-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-white rounded-lg border border-gray-100 px-3 py-2 text-center shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
        >
          <div className="text-[11px] text-gray-400">{item.label}</div>
          <div className="text-sm font-bold text-gray-800 font-mono mt-0.5">{item.value}</div>
        </div>
      ))}
    </div>
  );
};
