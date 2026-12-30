import React from 'react';
import { Search } from 'lucide-react';
import type { ChatContact, ChatContactFilter } from '../types';
import { CHAT_CONTACT_FILTER_OPTIONS } from '../data/messageChatData';

interface MessageContactListProps {
  contacts: ChatContact[];
  currentContactId: string;
  searchKeyword: string;
  contactFilter: ChatContactFilter;
  onSearchChange: (value: string) => void;
  onFilterChange: (value: ChatContactFilter) => void;
  onSelect: (contact: ChatContact) => void;
}

// 会话列表栏：搜索（姓名/昵称/最后消息/标签）+ 全部/仅未读筛选 + 未读徽章
export const MessageContactList: React.FC<MessageContactListProps> = ({
  contacts,
  currentContactId,
  searchKeyword,
  contactFilter,
  onSearchChange,
  onFilterChange,
  onSelect,
}) => (
  <div className="w-64 border-r border-gray-100 flex flex-col bg-white">
    <div className="p-3 border-b border-gray-100 space-y-2">
      <div className="relative">
        <input
          type="text"
          value={searchKeyword}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="搜索会话"
          className="w-full pl-3 pr-8 py-1.5 bg-gray-50 border border-gray-200 rounded-md text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#10b981]"
        />
        <Search className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-2.5" />
      </div>
      <div className="flex items-center space-x-1.5">
        {CHAT_CONTACT_FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onFilterChange(option.value)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
              contactFilter === option.value
                ? 'bg-[#10b981] text-white'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>

    <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
      {contacts.length === 0 && (
        <div className="p-4 text-center text-[11px] text-gray-400">暂无符合条件的会话</div>
      )}
      {contacts.map((c) => {
        const isActive = c.id === currentContactId;
        return (
          <div
            key={c.id}
            onClick={() => onSelect(c)}
            className={`p-3 flex items-center space-x-3 cursor-pointer transition-colors ${
              isActive ? 'bg-emerald-50/40' : 'hover:bg-gray-50'
            }`}
          >
            <img
              src={c.avatar}
              alt={c.name}
              className="w-10 h-10 rounded-full object-cover border border-gray-100 flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-800 truncate">{c.name}</span>
                <span className="text-[10px] text-gray-400">{c.time}</span>
              </div>
              <div className="flex items-center justify-between mt-0.5">
                <p className="text-gray-500 truncate text-[11px]">{c.lastMessage}</p>
                {!!c.unreadCount && (
                  <span className="w-4 h-4 bg-red-500 text-white rounded-full text-[10px] flex items-center justify-center font-semibold flex-shrink-0">
                    {c.unreadCount}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
