import React from 'react';
import { Calendar, RotateCcw, Search } from 'lucide-react';
import { DISEASE_STATUS_OPTIONS } from '../../data/diseaseData';

interface DiseaseFilterBarProps {
  statusFilter: string;
  categoryFilter: string;
  categoryOptions: string[];
  dateStart: string;
  dateEnd: string;
  keyword: string;
  resultCount: number;
  onStatusChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onDateStartChange: (value: string) => void;
  onDateEndChange: (value: string) => void;
  onKeywordChange: (value: string) => void;
  onSearch: () => void;
  onReset: () => void;
}

const selectClass =
  'border border-gray-200 rounded-md px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:border-[#10b981]';

// 疾病列表筛选栏：状态 / 分类下拉由数据层选项驱动，更新时间区间真实参与过滤
export const DiseaseFilterBar: React.FC<DiseaseFilterBarProps> = ({
  statusFilter,
  categoryFilter,
  categoryOptions,
  dateStart,
  dateEnd,
  keyword,
  resultCount,
  onStatusChange,
  onCategoryChange,
  onDateStartChange,
  onDateEndChange,
  onKeywordChange,
  onSearch,
  onReset,
}) => (
  <div className="flex flex-wrap items-center gap-4 text-xs">
    <div className="flex items-center space-x-2">
      <span className="text-gray-500 font-medium">状态</span>
      <select value={statusFilter} onChange={(e) => onStatusChange(e.target.value)} className={selectClass}>
        <option value="全部">全部状态</option>
        {DISEASE_STATUS_OPTIONS.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
    </div>

    <div className="flex items-center space-x-2">
      <span className="text-gray-500 font-medium">分类</span>
      <select value={categoryFilter} onChange={(e) => onCategoryChange(e.target.value)} className={selectClass}>
        <option value="全部">全部分类</option>
        {categoryOptions.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>

    <div className="flex items-center space-x-2">
      <span className="text-gray-500 font-medium">更新时间</span>
      <div className="flex items-center space-x-1.5 border border-gray-200 rounded-md px-3 py-1.5 bg-white">
        <input
          type="date"
          value={dateStart}
          max={dateEnd || undefined}
          onChange={(e) => onDateStartChange(e.target.value)}
          className="focus:outline-none text-gray-700 text-xs"
        />
        <span className="text-gray-400">~</span>
        <input
          type="date"
          value={dateEnd}
          min={dateStart || undefined}
          onChange={(e) => onDateEndChange(e.target.value)}
          className="focus:outline-none text-gray-700 text-xs"
        />
        <Calendar className="w-3.5 h-3.5 text-gray-400" />
      </div>
    </div>

    <div className="flex items-center space-x-2 min-w-[240px]">
      <input
        type="text"
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
        placeholder="请输入疾病名称/症状/分类"
        className="flex-1 px-3 py-1.5 border border-gray-200 rounded-md text-gray-700 focus:outline-none focus:border-[#10b981]"
      />
      <button
        onClick={onSearch}
        title={`检索到 ${resultCount} 个疾病条目`}
        className="p-2 bg-[#10b981] hover:bg-[#059669] text-white rounded-md transition-colors shrink-0"
      >
        <Search className="w-4 h-4" />
      </button>
      <button
        onClick={onReset}
        className="p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 rounded-md transition-colors shrink-0"
      >
        <RotateCcw className="w-4 h-4" />
      </button>
    </div>
  </div>
);
