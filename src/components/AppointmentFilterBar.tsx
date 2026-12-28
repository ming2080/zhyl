import React, { useState } from 'react';
import { Calendar as CalendarIcon, ChevronDown, Search, X } from 'lucide-react';
import type { AppointmentItem } from '../types';
import {
  APPOINTMENT_CATEGORY_OPTIONS,
  APPOINTMENT_STAFF_OPTIONS,
  APPOINTMENT_STATUS_OPTIONS,
  getAppointmentDateBounds,
  getAppointmentDateRange,
  getAppointmentDateRangeLabel,
  getAppointmentShortRangeLabel,
} from '../data/appointmentData';

interface AppointmentFilterBarProps {
  viewMode: 'kanban' | 'table';
  // 日期边界与可选日期由工单数据推导
  appointments: AppointmentItem[];
  selectedDate: string;
  dateFilterScope: 'all' | 'specific';
  selectedStaff: string;
  selectedCategory: string;
  selectedStatus: string;
  searchQuery: string;
  onSelectDate: (date: string) => void;
  onShowAllDates: () => void;
  onStaffChange: (staff: string) => void;
  onCategoryChange: (category: string) => void;
  onStatusChange: (status: string) => void;
  onSearchChange: (query: string) => void;
}

// 预约看板筛选栏：日期、服务人员、服务类型、状态与关键字，选项全部由数据层维护
export const AppointmentFilterBar: React.FC<AppointmentFilterBarProps> = ({
  viewMode,
  appointments,
  selectedDate,
  dateFilterScope,
  selectedStaff,
  selectedCategory,
  selectedStatus,
  searchQuery,
  onSelectDate,
  onShowAllDates,
  onStaffChange,
  onCategoryChange,
  onStatusChange,
  onSearchChange,
}) => {
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);

  const bounds = getAppointmentDateBounds(appointments);
  const dateRange = getAppointmentDateRange(appointments);
  const rangeLabel = getAppointmentDateRangeLabel(appointments);
  const shortRangeLabel = getAppointmentShortRangeLabel(appointments);
  // 日期选择器标题月份取数据最新日期所在月
  const pickerMonthLabel = bounds
    ? `${bounds.max.split('-')[0]}年${Number(bounds.max.split('-')[1])}月`
    : '';

  return (
    <div className="flex flex-wrap items-center gap-4 pt-5 pb-5 text-xs text-gray-600 border-b border-gray-50">
      {/* Select Date */}
      <div className="flex items-center space-x-2 relative">
        <span className="text-gray-500 font-medium whitespace-nowrap">选择日期</span>
        <div
          id="date-picker-trigger"
          onClick={() => setShowDatePicker(!showDatePicker)}
          className="flex items-center justify-between w-44 px-3.5 py-2 bg-white border border-gray-200 rounded-lg cursor-pointer hover:border-[#10b981] transition-colors shadow-2xs"
        >
          <span className="font-mono text-gray-800">
            {dateFilterScope === 'all' && viewMode === 'table'
              ? `全部 (${shortRangeLabel})`
              : `${selectedDate}`}
          </span>
          <CalendarIcon className="w-4 h-4 text-gray-400 shrink-0" />
        </div>

        {/* Date Picker Popover restricted to the data date bounds */}
        {showDatePicker && (
          <div className="absolute top-11 left-0 w-72 bg-white rounded-xl shadow-xl border border-gray-100 p-3 z-50 animate-in fade-in">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-gray-100 font-semibold text-gray-800 text-xs">
              <span>{pickerMonthLabel}</span>
              <button
                onClick={() => setShowDatePicker(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="text-[11px] text-gray-400 mb-2">系统范围：{rangeLabel}</div>

            {viewMode === 'table' && (
              <button
                onClick={() => {
                  onShowAllDates();
                  setShowDatePicker(false);
                }}
                className={`w-full mb-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                  dateFilterScope === 'all'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
              >
                查看全部日期 ({rangeLabel})
              </button>
            )}

            <div className="grid grid-cols-6 gap-1 text-center">
              {dateRange.map((dateStr) => {
                const dayNum = Number(dateStr.split('-')[2]);
                const isSelected = dateFilterScope === 'specific' && selectedDate === dateStr;

                return (
                  <button
                    key={dateStr}
                    onClick={() => {
                      onSelectDate(dateStr);
                      setShowDatePicker(false);
                    }}
                    className={`py-1.5 rounded text-xs transition-colors ${
                      isSelected
                        ? 'bg-[#10b981] text-white font-bold'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {dayNum}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Select Staff */}
      <div className="flex items-center space-x-2">
        <span className="text-gray-500 font-medium whitespace-nowrap">服务人员</span>
        <div className="relative">
          <select
            id="select-staff"
            value={selectedStaff}
            onChange={(e) => onStaffChange(e.target.value)}
            className="appearance-none w-44 px-3.5 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:border-[#10b981] shadow-2xs pr-8 cursor-pointer"
          >
            <option value="all">请选择 (全部)</option>
            {APPOINTMENT_STAFF_OPTIONS.map((staff) => (
              <option key={staff.name} value={staff.name}>
                {staff.name} ({staff.title})
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Select Service Type */}
      <div className="flex items-center space-x-2">
        <span className="text-gray-500 font-medium whitespace-nowrap">服务类型</span>
        <div className="relative">
          <select
            id="select-category"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="appearance-none w-40 px-3.5 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:border-[#10b981] shadow-2xs pr-8 cursor-pointer"
          >
            <option value="all">请选择 (全部)</option>
            {APPOINTMENT_CATEGORY_OPTIONS.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Select Status */}
      <div className="flex items-center space-x-2">
        <span className="text-gray-500 font-medium whitespace-nowrap">状态</span>
        <div className="relative">
          <select
            id="select-status"
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value)}
            className="appearance-none w-32 px-3 py-2 bg-white border border-gray-200 rounded-lg text-gray-700 focus:outline-none focus:border-[#10b981] shadow-2xs pr-8 cursor-pointer"
          >
            <option value="all">全部状态</option>
            {APPOINTMENT_STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Search box (particularly useful for table view) */}
      <div className="flex-1 min-w-[200px] flex items-center justify-end">
        <div className="relative w-full max-w-xs">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="搜索长者/服务项/工单号/地址..."
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:outline-none focus:border-[#10b981]"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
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
