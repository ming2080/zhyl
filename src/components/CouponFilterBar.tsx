import React from 'react';
import { Search, RotateCcw, ChevronDown } from 'lucide-react';
import { COUPON_STATUS_OPTIONS, COUPON_TYPE_OPTIONS } from '../data/couponData';

interface CouponFilterBarProps {
  statusFilter: string;
  typeFilter: string;
  scopeFilter: string;
  scopeOptions: string[];
  keyword: string;
  onStatusChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onScopeChange: (value: string) => void;
  onKeywordChange: (value: string) => void;
  onSearch: () => void;
  onReset: () => void;
}

const SelectField: React.FC<{
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}> = ({ label, value, options, onChange }) => (
  <div className="flex items-center space-x-2">
    <span className="text-gray-500 whitespace-nowrap">{label}</span>
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-white border border-gray-200 rounded-md px-3 py-1.5 pr-8 text-xs text-gray-700 focus:outline-none focus:border-[#10b981]"
      >
        <option value="all">请选择</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-2.5 pointer-events-none" />
    </div>
  </div>
);

export const CouponFilterBar: React.FC<CouponFilterBarProps> = (props) => (
  <div className="flex flex-wrap items-center gap-3">
    <SelectField label="状态" value={props.statusFilter} options={COUPON_STATUS_OPTIONS} onChange={props.onStatusChange} />
    <SelectField label="类型" value={props.typeFilter} options={COUPON_TYPE_OPTIONS} onChange={props.onTypeChange} />
    <SelectField label="适用范围" value={props.scopeFilter} options={props.scopeOptions} onChange={props.onScopeChange} />
    <div className="flex items-center flex-1 min-w-[180px] max-w-sm">
      <input
        type="text"
        value={props.keyword}
        onChange={(e) => props.onKeywordChange(e.target.value)}
        placeholder="请输入关键字"
        className="w-full border border-gray-200 rounded-md px-3 py-1.5 text-xs text-gray-700 focus:outline-none focus:border-[#10b981] placeholder:text-gray-400"
      />
    </div>
    <button type="button" onClick={props.onSearch} className="w-8 h-8 rounded-md bg-[#10b981] hover:bg-[#059669] text-white flex items-center justify-center transition-colors" title="搜索">
      <Search className="w-4 h-4" />
    </button>
    <button type="button" onClick={props.onReset} className="w-8 h-8 rounded-md border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center transition-colors" title="重置">
      <RotateCcw className="w-4 h-4" />
    </button>
  </div>
);
