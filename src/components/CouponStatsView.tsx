import React, { useMemo } from 'react';
import { ArrowLeft, Calendar, Download } from 'lucide-react';
import type { CouponDailyStat } from '../types';
import { summarizeCouponStats } from '../data/couponData';

interface CouponStatsViewProps {
  stats: CouponDailyStat[];
  startDate: string;
  endDate: string;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
  onBack: () => void;
  onNotice: (msg: string) => void;
}

export const CouponStatsView: React.FC<CouponStatsViewProps> = ({
  stats, startDate, endDate, onStartDateChange, onEndDateChange, onBack, onNotice,
}) => {
  const totals = useMemo(() => summarizeCouponStats(stats), [stats]);
  const cards = [
    { label: '领取总数量', value: totals.totalClaimed },
    { label: '领取人数', value: totals.claimedUsers },
    { label: '使用总数量', value: totals.totalUsed },
    { label: '使用人数', value: totals.usedUsers },
    { label: '优惠金额 (元)', value: totals.totalDiscount },
  ];
  return (
    <div className="p-6 max-w-[1600px] mx-auto text-xs space-y-5">
      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-4 bg-[#10b981] rounded-full"></span>
            <h1 className="text-sm font-semibold text-gray-800">优惠券数据</h1>
          </div>
          <button type="button" onClick={onBack} className="flex items-center space-x-1 text-gray-600 hover:text-gray-900 border border-gray-200 px-3 py-1.5 rounded-md">
            <ArrowLeft className="w-3.5 h-3.5" /><span>返回列表</span>
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {cards.map((card) => (
            <div key={card.label} className="bg-[#f9fafb] border border-gray-100 rounded-xl p-4 text-center">
              <p className="text-gray-500 text-xs">{card.label}</p>
              <p className="text-2xl font-bold text-gray-800 font-mono mt-1">{card.value}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
          <div className="flex items-center space-x-2">
            <span className="text-gray-500">选择日期</span>
            <div className="flex items-center border border-gray-200 rounded-md px-3 py-1.5 bg-white space-x-2">
              <input type="date" value={startDate} max={endDate} onChange={(e) => onStartDateChange(e.target.value)} className="text-center text-xs text-gray-700 focus:outline-none" />
              <span className="text-gray-400">~</span>
              <input type="date" value={endDate} min={startDate} onChange={(e) => onEndDateChange(e.target.value)} className="text-center text-xs text-gray-700 focus:outline-none" />
              <Calendar className="w-3.5 h-3.5 text-gray-400" />
            </div>
            <span className="text-gray-400">共 {stats.length} 天，汇总随区间联动</span>
          </div>
          <button type="button" onClick={() => onNotice(`已导出 ${startDate} 至 ${endDate} 共 ${stats.length} 天优惠券核销数据报表`)} className="px-4 py-1.5 border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-md font-medium transition-colors flex items-center space-x-1">
            <Download className="w-3.5 h-3.5" /><span>导出</span>
          </button>
        </div>
        <div className="overflow-x-auto border-t border-gray-100 pt-2">
          <table className="w-full text-left border-collapse">
            <thead><tr className="border-b border-gray-100 text-gray-500 font-normal">
              {['日期', '可领取数量', '领取数量', '领取人数', '使用数量', '使用人数', '优惠金额 (元)'].map((h) => (
                <th key={h} className="py-3 px-4 font-normal text-gray-600">{h}</th>
              ))}
            </tr></thead>
            <tbody className="divide-y divide-gray-50">
              {stats.map((stat) => (
                <tr key={stat.id} className="hover:bg-gray-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-gray-700">{stat.date}</td>
                  <td className="py-3.5 px-4 font-mono text-gray-600">{stat.availableCount}</td>
                  <td className="py-3.5 px-4 font-mono text-gray-600">{stat.claimedCount}</td>
                  <td className="py-3.5 px-4 font-mono text-gray-600">{stat.claimedUsers}</td>
                  <td className="py-3.5 px-4 font-mono text-gray-600">{stat.usedCount}</td>
                  <td className="py-3.5 px-4 font-mono text-gray-600">{stat.usedUsers}</td>
                  <td className="py-3.5 px-4 font-mono text-gray-700">{stat.discountAmount}</td>
                </tr>
              ))}
              {stats.length === 0 && <tr><td colSpan={7} className="text-center py-10 text-gray-400">该日期区间暂无优惠券数据</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
