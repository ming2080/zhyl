import React from 'react';
import { Calendar, RotateCcw, Search } from 'lucide-react';
import { INSTITUTION_STATUS_OPTIONS, INSTITUTION_TAG_STATUS_OPTIONS } from '../../data/institutionData';

interface InstitutionFilterBarProps {
  variant: 'institutions' | 'tags';
  keyword: string;
  onKeywordChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  featureTagFilter?: string;
  onFeatureTagFilterChange?: (value: string) => void;
  featureTagOptions?: string[];
  dateStart?: string;
  dateEnd?: string;
  onDateStartChange?: (value: string) => void;
  onDateEndChange?: (value: string) => void;
  onSearch: () => void;
  onReset: () => void;
}

// 机构管理筛选条：机构页（状态 / 特色标签 / 更新时间 / 关键字）与标签页（状态 / 关键字）共用
export const InstitutionFilterBar: React.FC<InstitutionFilterBarProps> = ({
  variant,
  keyword,
  onKeywordChange,
  statusFilter,
  onStatusFilterChange,
  featureTagFilter = '全部',
  onFeatureTagFilterChange,
  featureTagOptions = [],
  dateStart = '',
  dateEnd = '',
  onDateStartChange,
  onDateEndChange,
  onSearch,
  onReset,
}) => {
  const statusOptions = variant === 'institutions' ? INSTITUTION_STATUS_OPTIONS : INSTITUTION_TAG_STATUS_OPTIONS;
  const selectClass =
    'border border-gray-200 rounded-md px-3 py-1.5 bg-white text-gray-700 focus:outline-none focus:border-[#10b981]';
  return (
    <div className="flex flex-wrap items-center gap-4 text-xs">
      <div className="flex items-center space-x-2">
        <span className="text-gray-500 font-medium">状态</span>
        <select value={statusFilter} onChange={(e) => onStatusFilterChange(e.target.value)} className={selectClass}>
          <option value="全部">全部状态</option>
          {statusOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {variant === 'institutions' && (
        <>
          <div className="flex items-center space-x-2">
            <span className="text-gray-500 font-medium">特色标签</span>
            <select
              value={featureTagFilter}
              onChange={(e) => onFeatureTagFilterChange?.(e.target.value)}
              className={selectClass}
            >
              <option value="全部">全部标签</option>
              {featureTagOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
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
                onChange={(e) => onDateStartChange?.(e.target.value)}
                className="focus:outline-none text-gray-700 text-xs"
              />
              <span className="text-gray-400">~</span>
              <input
                type="date"
                value={dateEnd}
                onChange={(e) => onDateEndChange?.(e.target.value)}
                className="focus:outline-none text-gray-700 text-xs"
              />
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
            </div>
          </div>
        </>
      )}

      <div className="flex items-center space-x-2 min-w-[240px]">
        <input
          type="text"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          placeholder={variant === 'institutions' ? '请输入机构名称/地址/电话' : '请输入标签名称'}
          className="flex-1 px-3 py-1.5 border border-gray-200 rounded-md text-gray-700 focus:outline-none focus:border-[#10b981]"
        />
        <button
          onClick={onSearch}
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
};
