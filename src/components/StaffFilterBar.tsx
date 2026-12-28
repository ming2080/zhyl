import React from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import type { StaffFilterState } from '../types';
import { STAFF_SERVICE_TYPES, STAFF_STATUS_OPTIONS } from '../data/staffData';

interface StaffFilterBarProps {
  filter: StaffFilterState;
  dateBounds: { min: string; max: string } | null;
  isActive: boolean;
  onChange: (patch: Partial<StaffFilterState>) => void;
  onReset: () => void;
}

// 护工人员库筛选栏：服务类别、在岗状态、最新履约日期区间与关键字，选项由数据层维护
export const StaffFilterBar: React.FC<StaffFilterBarProps> = ({
  filter,
  dateBounds,
  isActive,
  onChange,
  onReset,
}) => {
  const selectClass =
    'px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:border-[#10b981]';
  const dateClass =
    'px-2 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-700 font-mono focus:outline-none focus:border-[#10b981]';

  return (
    <div className="flex flex-wrap items-center gap-4 pt-5 pb-5 text-xs text-gray-600 border-b border-gray-50">
      <div className="flex items-center space-x-2">
        <span className="text-gray-500 font-medium">服务类别</span>
        <select
          value={filter.serviceType}
          onChange={(e) =>
            onChange({ serviceType: e.target.value as StaffFilterState['serviceType'] })
          }
          className={selectClass}
        >
          <option value="all">全部类别</option>
          {STAFF_SERVICE_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center space-x-2">
        <span className="text-gray-500 font-medium">在岗状态</span>
        <select
          value={filter.status}
          onChange={(e) => onChange({ status: e.target.value as StaffFilterState['status'] })}
          className={selectClass}
        >
          <option value="all">全部状态</option>
          {STAFF_STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center space-x-2">
        <span className="text-gray-500 font-medium">最新履约</span>
        <input
          type="date"
          value={filter.dateFrom}
          min={dateBounds?.min}
          max={filter.dateTo || dateBounds?.max}
          onChange={(e) => onChange({ dateFrom: e.target.value })}
          className={dateClass}
        />
        <span className="text-gray-400">至</span>
        <input
          type="date"
          value={filter.dateTo}
          min={filter.dateFrom || dateBounds?.min}
          max={dateBounds?.max}
          onChange={(e) => onChange({ dateTo: e.target.value })}
          className={dateClass}
        />
      </div>

      {isActive && (
        <button
          type="button"
          onClick={onReset}
          className="flex items-center space-x-1 px-2.5 py-1.5 text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 hover:text-gray-700 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>重置筛选</span>
        </button>
      )}

      <div className="flex-1 min-w-[220px] flex justify-end">
        <div className="relative w-full max-w-xs">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filter.query}
            onChange={(e) => onChange({ query: e.target.value })}
            placeholder="搜索护工姓名/工号/职称/证书..."
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#10b981]"
          />
          {filter.query && (
            <button
              type="button"
              onClick={() => onChange({ query: '' })}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
