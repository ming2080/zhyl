import React from 'react';
import { Search, X } from 'lucide-react';
import { ALARM_HANDLE_STATUS_OPTIONS, ALARM_SEVERITY_OPTIONS } from '../data/videoMonitoringData';

interface Props {
  severity: string;
  handleStatus: string;
  searchQuery: string;
  onSeverityChange: (v: string) => void;
  onHandleStatusChange: (v: string) => void;
  onSearchChange: (v: string) => void;
  onReset: () => void;
}

// 安防告警筛选栏：严重程度、处置状态（新增）与关键字，选项由数据层驱动
export const VideoAlarmFilterBar: React.FC<Props> = ({
  severity, handleStatus, searchQuery,
  onSeverityChange, onHandleStatusChange, onSearchChange, onReset,
}) => {
  const hasFilter = severity !== 'all' || handleStatus !== 'all' || searchQuery.trim() !== '';
  const selectCls = 'px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:border-[#10b981]';
  return (
    <div className="flex flex-wrap items-center gap-4 pt-4 pb-4 text-xs text-gray-600 border-b border-gray-50">
      <div className="flex items-center space-x-2">
        <span className="text-gray-500 font-medium">严重程度</span>
        <select value={severity} onChange={(e) => onSeverityChange(e.target.value)} className={selectCls}>
          <option value="all">全部级别</option>
          {ALARM_SEVERITY_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
      <div className="flex items-center space-x-2">
        <span className="text-gray-500 font-medium">处置状态</span>
        <select value={handleStatus} onChange={(e) => onHandleStatusChange(e.target.value)} className={selectCls}>
          <option value="all">全部状态</option>
          {ALARM_HANDLE_STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
      {hasFilter && (
        <button onClick={onReset} className="text-emerald-700 hover:underline font-medium">重置筛选</button>
      )}
      <div className="flex-1 min-w-[220px] flex justify-end">
        <div className="relative w-full max-w-xs">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text" value={searchQuery} onChange={(e) => onSearchChange(e.target.value)}
            placeholder="搜索单号/长者/位置/类型..."
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#10b981]"
          />
          {searchQuery && (
            <button onClick={() => onSearchChange('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
