import React, { useState, useMemo } from 'react';
import { ArrowUpDown, Star, Award } from 'lucide-react';
import { StaffFilterState, StaffMember } from '../types';
import { MOCK_STAFF_LIST } from '../data/extendedData';
import {
  STAFF_STATUS_BADGE_STYLES,
  createDefaultStaffFilter,
  filterStaffMembers,
  getStaffDateBounds,
  getStaffSortRangeLabel,
  getStaffStatusSummary,
  isStaffFilterActive,
} from '../data/staffData';
import { StaffFilterBar } from './StaffFilterBar';
import { StaffSummaryStrip } from './StaffSummaryStrip';

interface StaffManagementProps {
  onNotice: (msg: string) => void;
  subPage: 'staff_list' | 'staff_schedule';
}

export const StaffManagement: React.FC<StaffManagementProps> = ({
  onNotice,
  subPage,
}) => {
  const [staffList, setStaffList] = useState<StaffMember[]>(MOCK_STAFF_LIST);
  // 默认筛选的日期区间由人员数据实际边界推导
  const defaultFilter = useMemo(() => createDefaultStaffFilter(MOCK_STAFF_LIST), []);
  const [filter, setFilter] = useState<StaffFilterState>(defaultFilter);

  const dateBounds = useMemo(() => getStaffDateBounds(staffList), [staffList]);
  const sortRangeLabel = useMemo(() => getStaffSortRangeLabel(staffList), [staffList]);
  const filterActive = isStaffFilterActive(filter, defaultFilter);

  const filteredStaff = useMemo(
    () => filterStaffMembers(staffList, filter),
    [staffList, filter]
  );

  // 汇总口径为当前筛选结果，筛选或切换状态后随之联动
  const staffSummary = useMemo(
    () => getStaffStatusSummary(filteredStaff),
    [filteredStaff]
  );

  const handleFilterChange = (patch: Partial<StaffFilterState>) =>
    setFilter((prev) => ({ ...prev, ...patch }));

  const handleResetFilter = () => {
    setFilter(defaultFilter);
    onNotice('已重置护工人员库筛选条件');
  };

  const handleToggleStatus = (staff: StaffMember) => {
    const nextStatus =
      staff.status === '服务中'
        ? '空闲接单'
        : staff.status === '空闲接单'
        ? '轮休'
        : '服务中';

    const updated = staffList.map((s) =>
      s.id === staff.id ? { ...s, status: nextStatus as '服务中' | '空闲接单' | '轮休' } : s
    );
    setStaffList(updated);
    onNotice(`已更新【${staff.name}】状态为: ${nextStatus}`);
  };

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-5">
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] min-h-[820px]">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-gray-100 gap-4">
          <div className="flex items-center space-x-3">
            <span className="w-1.5 h-4 bg-[#10b981] rounded-full"></span>
            <h1 className="text-base font-semibold text-gray-800 tracking-tight">
              {subPage === 'staff_schedule' ? '护工排班考勤与在岗调度' : '护工照护 - 专业服务人员库'}
            </h1>
            <span className="text-xs text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 font-medium">
              当前筛选 {filteredStaff.length} / 在册 {staffList.length} 名
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <div className="hidden md:flex items-center space-x-1.5 text-xs text-emerald-700 bg-emerald-50/80 px-2.5 py-1 rounded-md border border-emerald-200">
              <ArrowUpDown className="w-3 h-3" />
              <span>{sortRangeLabel}</span>
            </div>
          </div>
        </div>

        {/* Summary Strip: 口径为当前筛选结果，随筛选与状态切换联动 */}
        <StaffSummaryStrip
          summary={staffSummary}
          totalCount={staffList.length}
          isFiltered={filterActive}
        />

        {/* Filter Row: 类别/状态/最新履约日期区间/关键字 */}
        <StaffFilterBar
          filter={filter}
          dateBounds={dateBounds}
          isActive={filterActive}
          onChange={handleFilterChange}
          onReset={handleResetFilter}
        />

        {/* Staff Table */}
        <div className="mt-4 overflow-x-auto border border-gray-100 rounded-xl">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-gray-50/80 text-gray-500 border-b border-gray-100">
                <th className="py-3 px-3.5 text-left font-semibold w-24">工号</th>
                <th className="py-3 px-3.5 text-left font-semibold w-48">人员基本信息</th>
                <th className="py-3 px-3.5 text-left font-semibold w-28">专业服务类别</th>
                <th className="py-3 px-3.5 text-left font-semibold">国家认证资质与职称</th>
                <th className="py-3 px-3.5 text-center font-semibold w-28">9月累计工单</th>
                <th className="py-3 px-3.5 text-center font-semibold w-24">长者好评率</th>
                <th className="py-3 px-3.5 text-left font-semibold w-36">
                  <div className="flex items-center space-x-1">
                    <span>最新履约日期</span>
                    <ArrowUpDown className="w-3 h-3 text-emerald-600" />
                  </div>
                </th>
                <th className="py-3 px-3.5 text-center font-semibold w-24">当前状态</th>
                <th className="py-3 px-3.5 text-right font-semibold w-24">调度操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredStaff.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-gray-400">
                    当前筛选条件下暂无护工人员，可调整类别、状态或最新履约日期区间后重试
                  </td>
                </tr>
              )}
              {filteredStaff.map((staff) => {
                return (
                  <tr key={staff.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="py-3 px-3.5 font-mono text-gray-500 text-[11px]">
                      {staff.staffNo}
                    </td>

                    <td className="py-3 px-3.5">
                      <div className="flex items-center space-x-2.5">
                        <img
                          src={staff.avatar}
                          alt={staff.name}
                          className="w-8 h-8 rounded-full object-cover ring-1 ring-gray-200"
                        />
                        <div>
                          <div className="font-semibold text-gray-800 flex items-center space-x-1">
                            <span>{staff.name}</span>
                            <span className="text-[10px] text-gray-400 font-normal">
                              ({staff.gender})
                            </span>
                          </div>
                          <div className="text-[10px] text-gray-400 font-mono">
                            {staff.phone}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-3.5">
                      <span className="inline-block text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {staff.serviceType}
                      </span>
                    </td>

                    <td className="py-3 px-3.5">
                      <div className="text-gray-700 font-medium">{staff.title}</div>
                      <div className="text-[10px] text-gray-400 flex items-center space-x-1 mt-0.5">
                        <Award className="w-3 h-3 text-amber-500" />
                        <span>{staff.certificate}</span>
                      </div>
                    </td>

                    <td className="py-3 px-3.5 text-center font-bold text-gray-800">
                      {staff.monthlyOrders} 单
                    </td>

                    <td className="py-3 px-3.5 text-center">
                      <span className="inline-flex items-center space-x-1 text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{staff.satisfactionRate}</span>
                      </span>
                    </td>

                    <td className="py-3 px-3.5">
                      <div className="flex items-center space-x-1 font-semibold text-gray-800">
                        <span>{staff.latestServiceDate}</span>
                      </div>
                    </td>

                    <td className="py-3 px-3.5 text-center">
                      <span
                        className={`inline-block text-[11px] px-2.5 py-0.5 rounded-full border font-medium ${STAFF_STATUS_BADGE_STYLES[staff.status]}`}
                      >
                        {staff.status}
                      </span>
                    </td>

                    <td className="py-3 px-3.5 text-right">
                      <button
                        onClick={() => handleToggleStatus(staff)}
                        className="text-emerald-700 hover:text-emerald-900 font-medium hover:underline"
                      >
                        切换状态
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
