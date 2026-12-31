import React from 'react';
import { Search, RotateCcw } from 'lucide-react';

interface ProductFilterBarProps {
  pageTitle: string;
  statusFilter: string;
  onStatusChange: (value: string) => void;
  statusOptions: string[];
  categoryFilter: string;
  onCategoryChange: (value: string) => void;
  categoryOptions: string[];
  minPrice: string;
  onMinPriceChange: (value: string) => void;
  maxPrice: string;
  onMaxPriceChange: (value: string) => void;
  startDate: string;
  onStartDateChange: (value: string) => void;
  endDate: string;
  onEndDateChange: (value: string) => void;
  dateMin: string;
  dateMax: string;
  keyword: string;
  onKeywordChange: (value: string) => void;
  onSearch: () => void;
  onReset: () => void;
}

// 商品列表筛选栏：状态与分类选项、日期边界均由数据层推导后传入
export const ProductFilterBar: React.FC<ProductFilterBarProps> = (props) => (
  <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-4">
    <div className="flex items-center space-x-2.5 pb-2">
      <span className="w-1 h-4 bg-[#10b981] rounded-full"></span>
      <h1 className="text-sm font-semibold text-gray-800">{props.pageTitle}</h1>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
      <div className="flex items-center space-x-2">
        <span className="text-gray-500 whitespace-nowrap w-10">状态</span>
        <select
          value={props.statusFilter}
          onChange={(e) => props.onStatusChange(e.target.value)}
          className="flex-1 px-3 py-1.5 border border-gray-200 rounded-md text-gray-700 bg-white focus:outline-none focus:border-[#10b981]"
        >
          <option value="">请选择</option>
          {props.statusOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center space-x-2">
        <span className="text-gray-500 whitespace-nowrap w-10">分类</span>
        <select
          value={props.categoryFilter}
          onChange={(e) => props.onCategoryChange(e.target.value)}
          className="flex-1 px-3 py-1.5 border border-gray-200 rounded-md text-gray-700 bg-white focus:outline-none focus:border-[#10b981]"
        >
          <option value="">请选择</option>
          {props.categoryOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center space-x-2 md:col-span-2">
        <span className="text-gray-500 whitespace-nowrap w-10">价格</span>
        <div className="flex items-center space-x-2 flex-1">
          <input
            type="number"
            value={props.minPrice}
            onChange={(e) => props.onMinPriceChange(e.target.value)}
            placeholder="最低价格"
            className="flex-1 px-2.5 py-1.5 border border-gray-200 rounded-md text-gray-700 focus:outline-none focus:border-[#10b981]"
          />
          <span className="text-gray-400">-</span>
          <input
            type="number"
            value={props.maxPrice}
            onChange={(e) => props.onMaxPriceChange(e.target.value)}
            placeholder="最高价格"
            className="flex-1 px-2.5 py-1.5 border border-gray-200 rounded-md text-gray-700 focus:outline-none focus:border-[#10b981]"
          />
        </div>
      </div>
    </div>

    <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-1">
      <div className="flex items-center space-x-2 w-full md:w-auto min-w-[340px]">
        <span className="text-gray-500 whitespace-nowrap w-16">选择日期</span>
        <div className="flex items-center space-x-2 flex-1">
          <input
            type="date"
            min={props.dateMin}
            max={props.dateMax}
            value={props.startDate}
            onChange={(e) => props.onStartDateChange(e.target.value)}
            className="flex-1 px-2.5 py-1.5 border border-gray-200 rounded-md text-gray-700 text-xs focus:outline-none focus:border-[#10b981]"
          />
          <span className="text-gray-400">~</span>
          <input
            type="date"
            min={props.dateMin}
            max={props.dateMax}
            value={props.endDate}
            onChange={(e) => props.onEndDateChange(e.target.value)}
            className="flex-1 px-2.5 py-1.5 border border-gray-200 rounded-md text-gray-700 text-xs focus:outline-none focus:border-[#10b981]"
          />
        </div>
      </div>

      <div className="flex items-center space-x-3 w-full md:w-auto flex-1 max-w-md">
        <input
          type="text"
          value={props.keyword}
          onChange={(e) => props.onKeywordChange(e.target.value)}
          placeholder="请输入关键字"
          className="flex-1 px-3 py-1.5 border border-gray-200 rounded-md text-gray-700 focus:outline-none focus:border-[#10b981]"
        />
        <button
          onClick={props.onSearch}
          className="p-2 bg-[#10b981] hover:bg-[#059669] text-white rounded-md transition-colors shrink-0"
        >
          <Search className="w-4 h-4" />
        </button>
        <button
          onClick={props.onReset}
          className="p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 rounded-md transition-colors shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
);
