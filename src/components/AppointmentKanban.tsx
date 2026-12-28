import React, { useState, useMemo } from 'react';
import {
  Clock,
  User,
  Phone,
  MapPin,
  FileText,
  X,
  Plus,
  LayoutGrid,
  Table as TableIcon,
  ArrowUpDown,
  Filter,
} from 'lucide-react';
import {
  AppointmentCategory,
  AppointmentFilterState,
  AppointmentItem,
  AppointmentStatus,
} from '../types';
import { INITIAL_APPOINTMENTS } from '../data/mockData';
import {
  APPOINTMENT_CATEGORY_BADGE_STYLES,
  APPOINTMENT_CATEGORY_OPTIONS,
  APPOINTMENT_DEFAULT_USER_AVATAR,
  APPOINTMENT_NEXT_STATUS,
  APPOINTMENT_STAFF_OPTIONS,
  APPOINTMENT_STATUS_STYLES,
  APPOINTMENT_TIME_SLOTS,
  filterAppointments,
  getAppointmentDateBounds,
  getAppointmentDateRange,
  getAppointmentDateRangeLabel,
  getAppointmentLongRangeLabel,
  getAppointmentSortRangeLabel,
  getAppointmentStaffAvatar,
  getAppointmentSummary,
  getDefaultAppointmentDate,
  isAppointmentFilterActive,
  sortAppointmentsDesc,
} from '../data/appointmentData';
import { AppointmentFilterBar } from './AppointmentFilterBar';
import { AppointmentSummaryStrip } from './AppointmentSummaryStrip';

interface AppointmentKanbanProps {
  onNotice: (msg: string) => void;
}

export const AppointmentKanban: React.FC<AppointmentKanbanProps> = ({
  onNotice,
}) => {
  // View mode: kanban or table
  const [viewMode, setViewMode] = useState<'kanban' | 'table'>('kanban');

  // Date selection: 默认选中工单数据中最新一天，日期范围由数据边界推导
  const defaultDate = getDefaultAppointmentDate(INITIAL_APPOINTMENTS);
  const [selectedDate, setSelectedDate] = useState<string>(defaultDate);
  const [selectedStaff, setSelectedStaff] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dateFilterScope, setDateFilterScope] = useState<'all' | 'specific'>('specific');

  const [appointments, setAppointments] = useState<AppointmentItem[]>(INITIAL_APPOINTMENTS);
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentItem | null>(null);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  // New appointment form state
  const [newTitle, setNewTitle] = useState('适老化居家跌倒风险评估与巡检');
  const [newDate, setNewDate] = useState(defaultDate);
  const [newHour, setNewHour] = useState(11);
  const [newTimeRange, setNewTimeRange] = useState('11:00-12:00');
  const [newCategory, setNewCategory] = useState<AppointmentCategory>(APPOINTMENT_CATEGORY_OPTIONS[0]);
  const [newStaff, setNewStaff] = useState(APPOINTMENT_STAFF_OPTIONS[0].name);
  const [newUserName, setNewUserName] = useState('高素琴');
  const [newUserAge, setNewUserAge] = useState(82);
  const [newUserPhone, setNewUserPhone] = useState('138****6699');
  const [newUserAddress, setNewUserAddress] = useState('康乐家园 3栋 1单元 502室');
  const [newNotes, setNewNotes] = useState('老人独居有骨质疏松史，重点排查卫生间和卧室夜行照明防滑。');

  // 筛选状态汇总为数据层口径，过滤与降序排序由数据层统一处理
  const filterState: AppointmentFilterState = {
    selectedDate,
    dateScope: dateFilterScope,
    staff: selectedStaff,
    category: selectedCategory,
    status: selectedStatus,
    query: searchQuery,
  };

  const filteredAppointments = useMemo(
    () => filterAppointments(appointments, filterState, viewMode),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [appointments, viewMode, selectedDate, dateFilterScope, selectedStaff, selectedCategory, selectedStatus, searchQuery],
  );

  // 汇总条随当前筛选结果联动，口径说明按视图与筛选状态推导
  const summary = getAppointmentSummary(filteredAppointments);
  const summaryNote = isAppointmentFilterActive(filterState, viewMode, defaultDate)
    ? `汇总为当前筛选结果（${summary.total} 单），全部排班共 ${appointments.length} 单`
    : viewMode === 'kanban'
      ? `汇总为 ${selectedDate} 当日排班（${summary.total} 单），全部排班共 ${appointments.length} 单，筛选后随结果联动`
      : `汇总为全部排班工单（${appointments.length} 单），筛选后随结果联动`;

  const getAppointmentsForHour = (hour: number) => {
    return filteredAppointments.filter((apt) => apt.startHour === hour);
  };

  const getStatusStyle = (status: AppointmentStatus) => APPOINTMENT_STATUS_STYLES[status];

  const getCategoryBadge = (cat: AppointmentCategory) =>
    APPOINTMENT_CATEGORY_BADGE_STYLES[cat];

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanDateStr = newDate.replace(/-/g, '');
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const generatedOrderNo = `WO-${cleanDateStr}-${randomSuffix}`;

    const newApt: AppointmentItem = {
      id: `apt-${Date.now()}`,
      orderNo: generatedOrderNo,
      title: newTitle,
      timeRange: newTimeRange,
      startHour: newHour,
      userName: newUserName,
      userAge: Number(newUserAge) || 80,
      staffName: newStaff,
      userAvatar: APPOINTMENT_DEFAULT_USER_AVATAR,
      staffAvatar: getAppointmentStaffAvatar(newStaff),
      status: '待服务',
      category: newCategory,
      date: newDate,
      phone: newUserPhone,
      address: newUserAddress,
      notes: newNotes,
    };

    // Keep sorted descending by time
    const updated = sortAppointmentsDesc([newApt, ...appointments]);

    setAppointments(updated);
    setShowAddModal(false);
    onNotice(`已成功添加工单【${newTitle}】(${newDate} ${newTimeRange})`);
  };

  const handleToggleStatus = (aptToUpdate: AppointmentItem) => {
    const nextStatus: AppointmentStatus = APPOINTMENT_NEXT_STATUS[aptToUpdate.status];

    const updated = appointments.map((a) =>
      a.id === aptToUpdate.id ? { ...a, status: nextStatus } : a
    );
    setAppointments(updated);
    if (selectedAppointment && selectedAppointment.id === aptToUpdate.id) {
      setSelectedAppointment({ ...selectedAppointment, status: nextStatus });
    }
    onNotice(`工单【${aptToUpdate.title}】状态已更新为: ${nextStatus}`);
  };

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-5">
      {/* Kanban Main Card */}
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] min-h-[820px]">
        {/* Title Header with Mode Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-gray-100 gap-4">
          <div className="flex items-center space-x-3">
            <span className="w-1.5 h-4 bg-[#10b981] rounded-full"></span>
            <h1 className="text-base font-semibold text-gray-800 tracking-tight">
              预约看板
            </h1>

            {/* View Mode Toggle: Kanban vs Table */}
            <div className="flex items-center bg-gray-100 p-0.5 rounded-lg text-xs font-medium ml-3">
              <button
                id="tab-view-kanban"
                onClick={() => setViewMode('kanban')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition-all ${
                  viewMode === 'kanban'
                    ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>看板视图</span>
              </button>
              <button
                id="tab-view-table"
                onClick={() => setViewMode('table')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition-all ${
                  viewMode === 'table'
                    ? 'bg-white text-emerald-700 shadow-xs font-semibold'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
                <span>表格列表</span>
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Sort order badge indicator */}
            <div className="hidden md:flex items-center space-x-1.5 text-xs text-emerald-700 bg-emerald-50/80 px-2.5 py-1 rounded-md border border-emerald-200">
              <ArrowUpDown className="w-3 h-3" />
              <span>{getAppointmentSortRangeLabel(appointments)}</span>
            </div>

            <button
              id="btn-add-appointment"
              onClick={() => setShowAddModal(true)}
              className="px-3.5 py-1.5 text-xs bg-[#10b981] hover:bg-[#059669] text-white rounded-lg flex items-center space-x-1.5 font-medium transition-colors shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>新增排班预约</span>
            </button>
          </div>
        </div>

        {/* Filter Controls Row */}
        <AppointmentFilterBar
          viewMode={viewMode}
          appointments={appointments}
          selectedDate={selectedDate}
          dateFilterScope={dateFilterScope}
          selectedStaff={selectedStaff}
          selectedCategory={selectedCategory}
          selectedStatus={selectedStatus}
          searchQuery={searchQuery}
          onSelectDate={(dateStr) => {
            setSelectedDate(dateStr);
            setDateFilterScope('specific');
            onNotice(`已切换日期至: ${dateStr}`);
          }}
          onShowAllDates={() => {
            setDateFilterScope('all');
            onNotice(
              `已切换为显示全部日期 ${getAppointmentDateRangeLabel(appointments)} (降序排列)`,
            );
          }}
          onStaffChange={(staff) => {
            setSelectedStaff(staff);
            onNotice(staff === 'all' ? '筛选：全部服务人员' : `筛选服务人员：${staff}`);
          }}
          onCategoryChange={(category) => {
            setSelectedCategory(category);
            onNotice(
              category === 'all' ? '筛选：全部服务类型' : `筛选服务类型：${category}`,
            );
          }}
          onStatusChange={setSelectedStatus}
          onSearchChange={setSearchQuery}
        />

        {/* Summary Strip: 随当前筛选结果联动 */}
        <AppointmentSummaryStrip summary={summary} note={summaryNote} />

        {/* VIEW MODE 1: KANBAN BOARD */}
        {viewMode === 'kanban' && (
          <div className="mt-4 border-t border-gray-100">
            <div className="py-2 text-[11px] text-gray-400 flex items-center justify-between">
              <span>当前看板日期：<strong className="text-gray-700">{selectedDate}</strong></span>
              <span>共找到 {filteredAppointments.length} 项排班工单</span>
            </div>

            {APPOINTMENT_TIME_SLOTS.map((hour) => {
              const slotAppointments = getAppointmentsForHour(hour);

              return (
                <div
                  key={hour}
                  id={`timeline-slot-${hour}`}
                  className="flex border-b border-gray-100/80 min-h-[105px] relative group hover:bg-gray-50/30 transition-colors"
                >
                  {/* Time Label Column on the Left */}
                  <div className="w-20 pt-3 text-xs text-gray-400 font-normal shrink-0 select-none">
                    {hour}:00
                  </div>

                  {/* Appointment Cards Slot Area */}
                  <div className="flex-1 py-3 flex flex-wrap gap-4 items-start pl-2">
                    {slotAppointments.length > 0 ? (
                      slotAppointments.map((apt) => {
                        const style = getStatusStyle(apt.status);

                        return (
                          <div
                            key={apt.id}
                            id={`appointment-card-${apt.id}`}
                            onClick={() => setSelectedAppointment(apt)}
                            className={`w-72 bg-white rounded-lg p-3.5 border border-gray-200/90 shadow-xs cursor-pointer transition-all duration-150 hover:shadow-md hover:border-gray-300 ${style.topBorder} flex flex-col justify-between`}
                          >
                            {/* Card Top: OrderNo & Category */}
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="text-[10px] text-gray-400 font-mono">
                                {apt.orderNo || apt.id}
                              </span>
                              <span
                                className={`text-[10px] px-2 py-0.5 rounded-full border ${getCategoryBadge(
                                  apt.category
                                )}`}
                              >
                                {apt.category}
                              </span>
                            </div>

                            {/* Card Title */}
                            <div className="text-xs font-bold text-gray-800 tracking-tight line-clamp-1">
                              {apt.title}
                            </div>

                            {/* Time & User info */}
                            <div className="mt-2 space-y-1 text-[11px] text-gray-500">
                              <div className="flex items-center justify-between">
                                <span>时间: {apt.timeRange}</span>
                                <span className="font-semibold text-gray-700">
                                  {apt.userName} ({apt.userAge || 78}岁)
                                </span>
                              </div>
                              <div className="text-[10px] text-gray-400 truncate">
                                地址: {apt.address}
                              </div>
                            </div>

                            {/* Bottom Avatars & Status */}
                            <div className="mt-3 pt-2 border-t border-gray-50 flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <img
                                  src={apt.staffAvatar}
                                  alt={apt.staffName}
                                  className="h-6 w-6 rounded-full ring-1 ring-gray-200 object-cover"
                                />
                                <span className="text-[11px] text-gray-600 font-medium">
                                  {apt.staffName}
                                </span>
                              </div>
                              <span
                                className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${style.badgeBg}`}
                              >
                                {apt.status}
                              </span>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="h-full flex items-center text-xs text-gray-300 italic opacity-0 group-hover:opacity-100 transition-opacity">
                        该时间段暂无排班
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* VIEW MODE 2: TABLE VIEW (Desc strictly sorted) */}
        {viewMode === 'table' && (
          <div className="mt-3">
            {/* Table summary note */}
            <div className="flex items-center justify-between py-2.5 px-3 bg-gray-50 rounded-lg text-xs text-gray-500 mb-3">
              <div className="flex items-center space-x-2">
                <Filter className="w-3.5 h-3.5 text-emerald-600" />
                <span>
                  共筛选出 <strong className="text-emerald-700">{filteredAppointments.length}</strong> 条服务记录
                  （{getAppointmentLongRangeLabel(appointments)}，表格每条数据均真实唯一，严格按时间降序排列）
                </span>
              </div>
              <div className="text-[11px] text-gray-400">
                点击行内操作可查看详情或快速变更状态
              </div>
            </div>

            {/* Main Table */}
            <div className="overflow-x-auto border border-gray-100 rounded-xl">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50/80 text-gray-500 border-b border-gray-100">
                    <th className="py-3 px-3.5 text-left font-semibold w-32">工单编号</th>
                    <th className="py-3 px-3.5 text-left font-semibold w-40">
                      <div className="flex items-center space-x-1">
                        <span>预约服务时间</span>
                        <ArrowUpDown className="w-3 h-3 text-emerald-600" />
                      </div>
                    </th>
                    <th className="py-3 px-3.5 text-left font-semibold">服务项目内容</th>
                    <th className="py-3 px-3.5 text-center font-semibold w-24">业务类别</th>
                    <th className="py-3 px-3.5 text-left font-semibold w-40">长者对象</th>
                    <th className="py-3 px-3.5 text-left font-semibold">服务地址</th>
                    <th className="py-3 px-3.5 text-left font-semibold w-32">指派护工/医生</th>
                    <th className="py-3 px-3.5 text-center font-semibold w-24">工单状态</th>
                    <th className="py-3 px-3.5 text-right font-semibold w-32">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredAppointments.length > 0 ? (
                    filteredAppointments.map((apt) => {
                      const style = getStatusStyle(apt.status);

                      return (
                        <tr
                          key={apt.id}
                          className="hover:bg-gray-50/70 transition-colors"
                        >
                          {/* Order No */}
                          <td className="py-3 px-3.5 font-mono text-gray-500 text-[11px]">
                            {apt.orderNo || apt.id}
                          </td>

                          {/* Time & Date (Descending) */}
                          <td className="py-3 px-3.5">
                            <div className="flex flex-col">
                              <span className="font-semibold text-gray-800">
                                {apt.date}
                              </span>
                              <span className="text-gray-500 text-[11px]">
                                {apt.timeRange}
                              </span>
                            </div>
                          </td>

                          {/* Title */}
                          <td className="py-3 px-3.5 font-medium text-gray-800">
                            <div className="line-clamp-1" title={apt.title}>
                              {apt.title}
                            </div>
                            <div className="text-[11px] text-gray-400 line-clamp-1">
                              {apt.notes}
                            </div>
                          </td>

                          {/* Category Badge */}
                          <td className="py-3 px-3.5 text-center">
                            <span
                              className={`inline-block text-[11px] px-2 py-0.5 rounded-full border ${getCategoryBadge(
                                apt.category
                              )}`}
                            >
                              {apt.category}
                            </span>
                          </td>

                          {/* Elderly / Client */}
                          <td className="py-3 px-3.5">
                            <div className="flex items-center space-x-2">
                              <img
                                src={apt.userAvatar}
                                alt={apt.userName}
                                className="w-7 h-7 rounded-full object-cover shrink-0 ring-1 ring-gray-100"
                              />
                              <div className="flex flex-col">
                                <span className="font-medium text-gray-800">
                                  {apt.userName} ({apt.userAge || 78}岁)
                                </span>
                                <span className="text-[10px] text-gray-400 font-mono">
                                  {apt.phone}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* Address */}
                          <td className="py-3 px-3.5 text-gray-600 max-w-[180px]">
                            <div className="truncate" title={apt.address}>
                              {apt.address}
                            </div>
                          </td>

                          {/* Staff */}
                          <td className="py-3 px-3.5">
                            <div className="flex items-center space-x-2">
                              <img
                                src={apt.staffAvatar}
                                alt={apt.staffName}
                                className="w-6 h-6 rounded-full object-cover shrink-0 ring-1 ring-gray-200"
                              />
                              <span className="font-medium text-gray-700">
                                {apt.staffName}
                              </span>
                            </div>
                          </td>

                          {/* Status */}
                          <td className="py-3 px-3.5 text-center">
                            <span
                              className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded border ${style.badgeBg}`}
                            >
                              {apt.status}
                            </span>
                          </td>

                          {/* Actions */}
                          <td className="py-3 px-3.5 text-right">
                            <div className="flex items-center justify-end space-x-2">
                              <button
                                onClick={() => setSelectedAppointment(apt)}
                                className="text-emerald-700 hover:text-emerald-900 font-medium hover:underline"
                              >
                                详情
                              </button>
                              <span className="text-gray-300">|</span>
                              <button
                                onClick={() => handleToggleStatus(apt)}
                                className="text-gray-500 hover:text-gray-800 hover:underline"
                                title="点击流转工单状态"
                              >
                                变更
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={9} className="py-12 text-center text-gray-400">
                        暂无符合筛选条件的工单记录
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Appointment Detail Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-[1px] flex items-center justify-center z-50 p-4 animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl border border-gray-100 overflow-hidden text-xs">
            <div className="px-6 py-4 bg-gray-50/80 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-4 bg-[#10b981] rounded-full"></span>
                <span className="text-sm font-bold text-gray-800">
                  工单预约详情
                </span>
                <span className="text-xs font-mono text-gray-400">
                  {selectedAppointment.orderNo}
                </span>
              </div>
              <button
                onClick={() => setSelectedAppointment(null)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between pb-3 border-b border-gray-100">
                <div>
                  <h3 className="text-base font-bold text-gray-800">
                    {selectedAppointment.title}
                  </h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span
                      className={`px-2 py-0.5 rounded border text-[11px] ${getCategoryBadge(
                        selectedAppointment.category
                      )}`}
                    >
                      {selectedAppointment.category}
                    </span>
                    <span className="text-gray-500 font-mono text-[11px]">
                      {selectedAppointment.date}
                    </span>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                    getStatusStyle(selectedAppointment.status).badgeBg
                  }`}
                >
                  {selectedAppointment.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-gray-600">
                <div className="flex items-center space-x-2 p-2.5 bg-gray-50 rounded-lg">
                  <User className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <div className="text-[10px] text-gray-400">长者姓名</div>
                    <div className="font-semibold text-gray-800">
                      {selectedAppointment.userName} ({selectedAppointment.userAge || 78}岁)
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 p-2.5 bg-gray-50 rounded-lg">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <div className="text-[10px] text-gray-400">服务时间段</div>
                    <div className="font-semibold text-gray-800">
                      {selectedAppointment.timeRange}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 p-2.5 bg-gray-50 rounded-lg">
                  <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <div className="text-[10px] text-gray-400">紧急联系电话</div>
                    <div className="font-semibold text-gray-800 font-mono">
                      {selectedAppointment.phone || '138****5211'}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 p-2.5 bg-gray-50 rounded-lg">
                  <User className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <div className="text-[10px] text-gray-400">指定服务人员</div>
                    <div className="font-semibold text-gray-800">
                      {selectedAppointment.staffName}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] text-gray-400">服务地址</div>
                  <div className="text-gray-700 font-medium">
                    {selectedAppointment.address || '阳光福邸 3栋 2单元 402室'}
                  </div>
                </div>
              </div>

              <div className="p-3 bg-emerald-50/40 rounded-lg border border-emerald-100">
                <div className="flex items-center space-x-1.5 text-emerald-800 font-semibold mb-1">
                  <FileText className="w-3.5 h-3.5" />
                  <span>服务注意事项与医嘱记录</span>
                </div>
                <div className="text-gray-600 leading-relaxed">
                  {selectedAppointment.notes || '常规适老健康巡护，按期核验监测指标并留痕归档。'}
                </div>
              </div>
            </div>

            <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              <button
                onClick={() => handleToggleStatus(selectedAppointment)}
                className="px-3.5 py-1.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-lg font-medium transition-colors"
              >
                流转状态至: {APPOINTMENT_NEXT_STATUS[selectedAppointment.status]}
              </button>

              <button
                onClick={() => setSelectedAppointment(null)}
                className="px-4 py-1.5 text-gray-600 hover:bg-gray-200/60 rounded-lg transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Appointment Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-[1px] flex items-center justify-center z-50 p-4 animate-in fade-in">
          <form
            onSubmit={handleAddAppointment}
            className="bg-white rounded-2xl w-full max-w-lg shadow-2xl border border-gray-100 overflow-hidden text-xs"
          >
            <div className="px-6 py-4 bg-gray-50/80 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-4 bg-[#10b981] rounded-full"></span>
                <span className="text-sm font-bold text-gray-800">
                  新建预约工单
                  {(() => {
                    const bounds = getAppointmentDateBounds(appointments);
                    return bounds
                      ? ` (${bounds.max.split('-')[0]}年${Number(bounds.max.split('-')[1])}月)`
                      : '';
                  })()}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-3.5 max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block text-gray-500 font-medium mb-1">
                  服务项目名称
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                  placeholder="如：适老化居家安全巡检"
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#10b981]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-500 font-medium mb-1">
                    长者姓名
                  </label>
                  <input
                    type="text"
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#10b981]"
                  />
                </div>
                <div>
                  <label className="block text-gray-500 font-medium mb-1">
                    长者年龄
                  </label>
                  <input
                    type="number"
                    value={newUserAge}
                    onChange={(e) => setNewUserAge(Number(e.target.value))}
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#10b981]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-500 font-medium mb-1">
                    预约日期 ({getAppointmentDateRangeLabel(appointments)})
                  </label>
                  <select
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#10b981]"
                  >
                    {[...getAppointmentDateRange(appointments)].reverse().map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-500 font-medium mb-1">
                    服务时间槽
                  </label>
                  <select
                    value={newHour}
                    onChange={(e) => {
                      const h = parseInt(e.target.value);
                      setNewHour(h);
                      setNewTimeRange(`${h}:00-${h + 1}:00`);
                    }}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#10b981]"
                  >
                    {APPOINTMENT_TIME_SLOTS.map((h) => (
                      <option key={h} value={h}>
                        {h}:00 - {h + 1}:00
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-500 font-medium mb-1">
                    服务类别
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as AppointmentCategory)
                    }
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#10b981]"
                  >
                    {APPOINTMENT_CATEGORY_OPTIONS.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-500 font-medium mb-1">
                    指定服务人员
                  </label>
                  <select
                    value={newStaff}
                    onChange={(e) => setNewStaff(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#10b981]"
                  >
                    {APPOINTMENT_STAFF_OPTIONS.map((staff) => (
                      <option key={staff.name} value={staff.name}>
                        {staff.name} ({staff.title})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-500 font-medium mb-1">
                  联系电话
                </label>
                <input
                  type="text"
                  value={newUserPhone}
                  onChange={(e) => setNewUserPhone(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#10b981]"
                />
              </div>

              <div>
                <label className="block text-gray-500 font-medium mb-1">
                  详细服务地址
                </label>
                <input
                  type="text"
                  value={newUserAddress}
                  onChange={(e) => setNewUserAddress(e.target.value)}
                  required
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#10b981]"
                />
              </div>

              <div>
                <label className="block text-gray-500 font-medium mb-1">
                  服务注意事项与备注
                </label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#10b981]"
                />
              </div>
            </div>

            <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-gray-600 hover:bg-gray-200/60 rounded-lg transition-colors"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#10b981] hover:bg-[#059669] text-white rounded-lg font-medium transition-colors"
              >
                确认添加
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
