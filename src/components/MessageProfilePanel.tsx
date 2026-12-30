import React from 'react';
import type { ChatContact } from '../types';
import { formatChatMoney, getContactTotals } from '../data/messageChatData';

interface MessageProfilePanelProps {
  contact: ChatContact;
  onNotice: (msg: string) => void;
}

// 客户资料栏：累计订单数与消费金额由订单明细推导，与订单列表始终一致
export const MessageProfilePanel: React.FC<MessageProfilePanelProps> = ({ contact, onNotice }) => {
  const totals = getContactTotals(contact);

  return (
    <div className="p-4 space-y-5 overflow-y-auto flex-1">
      <div className="flex items-center space-x-3 pb-4 border-b border-gray-100">
        <img
          src={contact.avatar}
          alt={contact.name}
          className="w-12 h-12 rounded-full object-cover border border-gray-100 flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-gray-800 text-sm">{contact.name}</span>
            <button
              type="button"
              onClick={() => onNotice(`已调阅长者【${contact.name}】的完整健康档案`)}
              className="text-[#10b981] text-xs hover:underline"
            >
              查看资料
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {contact.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-emerald-50 text-[#10b981] border border-emerald-100 rounded text-[10px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-center py-2 bg-gray-50/70 rounded-lg">
        <div>
          <div className="text-[11px] text-gray-400">累计订单数</div>
          <div className="text-sm font-bold text-gray-800 font-mono mt-0.5">{totals.orderCount}</div>
        </div>
        <div>
          <div className="text-[11px] text-gray-400">累计消费金额 (元)</div>
          <div className="text-sm font-bold text-gray-800 font-mono mt-0.5">
            {formatChatMoney(totals.totalSpent)}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="text-xs font-semibold text-gray-800">订单列表 ({contact.orders.length})</div>
        <div className="space-y-2.5">
          {contact.orders.length === 0 && (
            <div className="text-center text-[11px] text-gray-400 py-3">暂无订单记录</div>
          )}
          {contact.orders.map((ord) => (
            <div key={ord.id} className="border border-gray-100 rounded-lg p-3 bg-gray-50/40 space-y-2">
              <div className="text-[11px] text-gray-500 font-medium">{ord.status}</div>
              <div className="flex items-center space-x-2.5">
                <img src={ord.image} alt={ord.title} className="w-12 h-12 rounded object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-800 truncate text-[11px]">{ord.title}</p>
                  <button
                    type="button"
                    onClick={() => onNotice(`正在查看订单明细【${ord.id}】`)}
                    className="text-[#10b981] text-[10px] hover:underline mt-0.5"
                  >
                    订单详情
                  </button>
                </div>
              </div>
              <div className="text-[10px] text-gray-400 font-mono">下单时间: {ord.orderTime}</div>
              <div className="text-[10px] text-gray-700 font-mono">订单金额: {ord.amount}元</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
