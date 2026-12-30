import React from 'react';
import { Search } from 'lucide-react';
import type { ChatProduct } from '../types';

interface MessageProductPanelProps {
  products: ChatProduct[];
  searchKeyword: string;
  onSearchChange: (value: string) => void;
  onSend: (product: ChatProduct) => void;
}

// 商品列表栏：标题搜索真实过滤，无结果时给出空状态
export const MessageProductPanel: React.FC<MessageProductPanelProps> = ({
  products,
  searchKeyword,
  onSearchChange,
  onSend,
}) => (
  <div className="flex flex-col flex-1 overflow-hidden">
    <div className="p-3 border-b border-gray-100">
      <div className="relative">
        <input
          type="text"
          value={searchKeyword}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="搜索商品"
          className="w-full pl-3 pr-8 py-1.5 bg-gray-50 border border-gray-200 rounded-md text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#10b981]"
        />
        <Search className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-2.5" />
      </div>
    </div>

    <div className="p-3 space-y-3 overflow-y-auto flex-1">
      {products.length === 0 && (
        <div className="text-center text-[11px] text-gray-400 py-4">暂无符合条件的商品</div>
      )}
      {products.map((prod) => (
        <div
          key={prod.id}
          className="border border-gray-100 rounded-lg p-2.5 bg-white hover:border-gray-200 transition-colors flex items-center space-x-2.5"
        >
          <img src={prod.image} alt={prod.title} className="w-14 h-14 rounded object-cover flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-800 truncate text-[11px]">{prod.title}</p>
            <div className="flex items-center justify-between mt-1.5">
              <span className="text-[#10b981] font-bold font-mono text-xs">¥{prod.price}</span>
              <button
                type="button"
                onClick={() => onSend(prod)}
                className="px-2.5 py-1 bg-[#10b981] hover:bg-[#059669] text-white rounded text-[11px] font-medium transition-colors"
              >
                发送
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
