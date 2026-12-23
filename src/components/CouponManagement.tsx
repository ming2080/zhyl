import React, { useState, useMemo, useEffect } from 'react';
import {
  Calendar,
  Clock,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Check,
  CheckCircle2,
  X,
} from 'lucide-react';
import type { CouponItem, CouponType } from '../types';
import {
  INITIAL_COUPONS,
  INITIAL_COUPON_STATS,
  COUPON_PAGE_SIZE,
  COUPON_TYPE_OPTIONS,
  getEffectiveCouponStatus,
  summarizeCoupons,
} from '../data/couponData';
import { CouponFilterBar } from './CouponFilterBar';
import { CouponSummaryStrip } from './CouponSummaryStrip';
import { CouponStatsView } from './CouponStatsView';

interface CouponManagementProps {
  onNotice: (msg: string) => void;
}

export const CouponManagement: React.FC<CouponManagementProps> = ({ onNotice }) => {
  const [coupons, setCoupons] = useState<CouponItem[]>(INITIAL_COUPONS);
  const [viewMode, setViewMode] = useState<'list' | 'create' | 'stats'>('list');
  const [editingCoupon, setEditingCoupon] = useState<CouponItem | null>(null);

  // List filter state
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [scopeFilter, setScopeFilter] = useState<string>('all');
  const [keyword, setKeyword] = useState<string>('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = COUPON_PAGE_SIZE;

  // Form State (Matches Screenshot 2 & 3: 新增优惠券)
  const [formName, setFormName] = useState('');
  const [formAmount, setFormAmount] = useState('');
  const [formCount, setFormCount] = useState('');
  const [thresholdType, setThresholdType] = useState<'threshold' | 'no-threshold'>('threshold');
  const [thresholdAmount, setThresholdAmount] = useState('');
  const [limitType, setLimitType] = useState<'limited' | 'unlimited'>('limited');
  const [maxPerUser, setMaxPerUser] = useState('1');
  const [validityType, setValidityType] = useState<'permanent' | 'fixed' | 'days'>('permanent');
  const [startDate, setStartDate] = useState('2026-09-18');
  const [startHour, setStartHour] = useState('12');
  const [startMinute, setStartMinute] = useState('00');
  const [endDate, setEndDate] = useState('2026-09-19');
  const [endHour, setEndHour] = useState('12');
  const [endMinute, setEndMinute] = useState('00');
  const [validDays, setValidDays] = useState('7');
  const [specifyProduct, setSpecifyProduct] = useState(false);
  const [specifyCustomer, setSpecifyCustomer] = useState(false);
  const [couponType, setCouponType] = useState<CouponType>('公开券');
  const [remarks, setRemarks] = useState('');

  // Stats view date filter（默认覆盖全部按日统计的日期范围）
  const statsDates = INITIAL_COUPON_STATS.map((stat) => stat.date).sort();
  const [statsStartDate, setStatsStartDate] = useState(statsDates[0] ?? '');
  const [statsEndDate, setStatsEndDate] = useState(statsDates[statsDates.length - 1] ?? '');
  const filteredStats = useMemo(
    () => INITIAL_COUPON_STATS.filter((stat) => stat.date >= statsStartDate && stat.date <= statsEndDate),
    [statsStartDate, statsEndDate]
  );
  const scopeOptions = useMemo(() => Array.from(new Set(coupons.map((c) => c.scope))), [coupons]);
  const summary = useMemo(() => summarizeCoupons(coupons), [coupons]);

  // Filtered & sorted coupons (strictly descending by publishTime)
  const filteredCoupons = useMemo(() => {
    return coupons
      .filter((c) => {
        const matchesStatus = statusFilter === 'all' || getEffectiveCouponStatus(c) === statusFilter;
        const matchesType = typeFilter === 'all' || c.couponType === typeFilter;
        const matchesScope = scopeFilter === 'all' || c.scope === scopeFilter;
        const q = keyword.trim().toLowerCase();
        const matchesKeyword =
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.content.toLowerCase().includes(q) ||
          c.scope.toLowerCase().includes(q) ||
          c.targetUser.toLowerCase().includes(q);

        return matchesStatus && matchesType && matchesScope && matchesKeyword;
      })
      .sort((a, b) => new Date(b.publishTime).getTime() - new Date(a.publishTime).getTime());
  }, [coupons, statusFilter, typeFilter, scopeFilter, keyword]);

  const totalPages = Math.ceil(filteredCoupons.length / pageSize) || 1;
  const paginatedCoupons = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredCoupons.slice(start, start + pageSize);
  }, [filteredCoupons, currentPage, pageSize]);

  // 筛选或删除后若当前页超出范围，自动回落到最后一页，避免空页
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const handleOpenCreate = () => {
    setEditingCoupon(null);
    setFormName('');
    setFormAmount('');
    setFormCount('');
    setThresholdType('threshold');
    setThresholdAmount('200');
    setLimitType('limited');
    setMaxPerUser('1');
    setValidityType('permanent');
    setStartDate('2026-09-18');
    setStartHour('12');
    setStartMinute('00');
    setEndDate('2026-09-19');
    setEndHour('12');
    setEndMinute('00');
    setValidDays('7');
    setSpecifyProduct(false);
    setSpecifyCustomer(false);
    setCouponType('公开券');
    setRemarks('');
    setViewMode('create');
  };

  const handleOpenEdit = (c: CouponItem) => {
    setEditingCoupon(c);
    setFormName(c.name);
    setFormAmount(String(c.discountAmount));
    setFormCount(String(c.totalCount));
    if (c.minSpend > 0) {
      setThresholdType('threshold');
      setThresholdAmount(String(c.minSpend));
    } else {
      setThresholdType('no-threshold');
      setThresholdAmount('');
    }
    setLimitType('limited');
    setMaxPerUser('1');
    setValidityType('permanent');
    setSpecifyProduct(c.scope !== '全部商品');
    setSpecifyCustomer(c.targetUser !== '全部客户');
    setCouponType(c.couponType);
    setRemarks(c.remarks || '');
    setViewMode('create');
  };

  const handleSaveCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      onNotice('请输入优惠券名称');
      return;
    }
    if (coupons.some((c) => c.name === formName.trim() && c.id !== editingCoupon?.id)) {
      onNotice('已存在同名优惠券，请更换名称');
      return;
    }
    const amountVal = parseFloat(formAmount);
    const countVal = parseInt(formCount, 10);
    if (!amountVal || amountVal <= 0) { onNotice('请输入大于 0 的优惠券金额'); return; }
    if (!countVal || countVal <= 0) { onNotice('请输入大于 0 的优惠券数量'); return; }
    if (editingCoupon && countVal < editingCoupon.claimedCount) {
      onNotice(`总数量不能小于已领取数量 ${editingCoupon.claimedCount}`);
      return;
    }
    const minSpendVal = thresholdType === 'threshold' ? parseFloat(thresholdAmount) || 0 : 0;
    if (thresholdType === 'threshold' && minSpendVal <= amountVal) {
      onNotice('使用门槛须大于优惠券金额');
      return;
    }
    const contentStr =
      minSpendVal > 0 ? `¥${amountVal} 满${minSpendVal}元可用` : `¥${amountVal} 无门槛`;

    if (editingCoupon) {
      setCoupons((prev) =>
        prev.map((item) =>
          item.id === editingCoupon.id
            ? {
                ...item,
                name: formName.trim(),
                discountAmount: amountVal,
                minSpend: minSpendVal,
                content: contentStr,
                totalCount: countVal,
                scope: specifyProduct ? (item.scope === '全部商品' ? '指定适老服务/设备' : item.scope) : '全部商品',
                targetUser: specifyCustomer ? (item.targetUser === '全部客户' ? '指定敬老用户群' : item.targetUser) : '全部客户',
                couponType,
                remarks: remarks.trim(),
              }
            : item
        )
      );
      onNotice(`已更新优惠券【${formName.trim()}】`);
    } else {
      const newCoupon: CouponItem = {
        id: `cp-${Date.now()}`,
        name: formName.trim(),
        status: '可领用',
        content: contentStr,
        discountAmount: amountVal,
        minSpend: minSpendVal,
        scope: specifyProduct ? '指定适老服务/设备' : '全部商品',
        targetUser: specifyCustomer ? '指定敬老用户群' : '全部客户',
        claimedCount: 0,
        totalCount: countVal,
        publishTime: new Date().toLocaleString('sv-SE').slice(0, 19),
        couponType,
        remarks: remarks.trim(),
      };
      setCoupons((prev) => [newCoupon, ...prev]);
      onNotice(`已成功发布优惠券【${newCoupon.name}】`);
    }

    setViewMode('list');
  };

  const handleDelete = (c: CouponItem) => {
    setCoupons((prev) => prev.filter((item) => item.id !== c.id));
    setSelectedIds((prev) => prev.filter((id) => id !== c.id));
    onNotice(`已删除优惠券【${c.name}】`);
  };

  const handleToggleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(paginatedCoupons.map((c) => c.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBatchOperation = () => {
    if (selectedIds.length === 0) {
      onNotice('请先选择需要批量操作的优惠券');
      return;
    }
    const selected = coupons.filter((c) => selectedIds.includes(c.id));
    const shouldOffline = selected.some((c) => getEffectiveCouponStatus(c) !== '已下架');
    setCoupons((prev) => prev.map((c) => selectedIds.includes(c.id)
      ? { ...c, status: shouldOffline ? '已下架' : '可领用' }
      : c));
    onNotice(`已批量${shouldOffline ? '下架' : '恢复上架'} ${selectedIds.length} 张优惠券`);
    setSelectedIds([]);
  };

  if (viewMode === 'stats') {
    return (
      <CouponStatsView
        stats={filteredStats}
        startDate={statsStartDate}
        endDate={statsEndDate}
        onStartDateChange={setStatsStartDate}
        onEndDateChange={setStatsEndDate}
        onBack={() => setViewMode('list')}
        onNotice={onNotice}
      />
    );
  }

  // -----------------------------------------------------------------
  // VIEW: CREATE / EDIT (Matches Screenshots 2 & 3: 新增优惠券)
  // -----------------------------------------------------------------
  if (viewMode === 'create') {
    return (
      <div className="p-6 max-w-[1600px] mx-auto text-xs">
        <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-6">
          <div className="flex items-center space-x-2.5 pb-5 border-b border-gray-100">
            <span className="w-1 h-4 bg-[#10b981] rounded-full"></span>
            <h1 className="text-sm font-semibold text-gray-800">
              {editingCoupon ? '编辑优惠券' : '新增优惠券'}
            </h1>
          </div>

          <form onSubmit={handleSaveCoupon} className="space-y-6 max-w-3xl">
            {/* 优惠券名称 */}
            <div className="flex items-center">
              <label className="w-28 text-gray-600">
                <span className="text-red-500 mr-0.5">*</span>优惠券名称
              </label>
              <div className="flex-1">
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="请输入"
                  className="w-full max-w-sm px-3 py-2 border border-gray-200 rounded-md text-gray-800 focus:outline-none focus:border-[#10b981] text-xs placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* 优惠券金额 */}
            <div className="flex items-center">
              <label className="w-28 text-gray-600">
                <span className="text-red-500 mr-0.5">*</span>优惠券金额
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  value={formAmount}
                  onChange={(e) => setFormAmount(e.target.value)}
                  className="w-36 px-3 py-2 border border-gray-200 rounded-md text-gray-800 focus:outline-none focus:border-[#10b981] text-xs font-mono"
                />
                <span className="text-gray-500">元</span>
              </div>
            </div>

            {/* 数量 */}
            <div className="flex items-center">
              <label className="w-28 text-gray-600">
                <span className="text-red-500 mr-0.5">*</span>数量
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  value={formCount}
                  onChange={(e) => setFormCount(e.target.value)}
                  className="w-36 px-3 py-2 border border-gray-200 rounded-md text-gray-800 focus:outline-none focus:border-[#10b981] text-xs font-mono"
                />
                <span className="text-gray-500">张</span>
              </div>
            </div>

            {/* 优惠券门槛 */}
            <div className="flex items-start">
              <label className="w-28 pt-1.5 text-gray-600">优惠券门槛</label>
              <div className="flex-1 space-y-3">
                <div className="flex items-center space-x-3">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="threshold"
                      checked={thresholdType === 'threshold'}
                      onChange={() => setThresholdType('threshold')}
                      className="text-[#10b981] accent-[#10b981]"
                    />
                    <span className="text-gray-700">有门槛 订单满</span>
                  </label>
                  <input
                    type="number"
                    value={thresholdAmount}
                    onChange={(e) => setThresholdAmount(e.target.value)}
                    disabled={thresholdType !== 'threshold'}
                    className="w-28 px-2.5 py-1.5 border border-gray-200 rounded-md text-gray-800 focus:outline-none focus:border-[#10b981] text-xs font-mono disabled:bg-gray-50"
                  />
                  <span className="text-gray-600">元 可用</span>
                </div>

                <div>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="threshold"
                      checked={thresholdType === 'no-threshold'}
                      onChange={() => setThresholdType('no-threshold')}
                      className="text-[#10b981] accent-[#10b981]"
                    />
                    <span className="text-gray-700">无门槛</span>
                  </label>
                </div>
              </div>
            </div>

            {/* 每人最多领取数量限制 */}
            <div className="flex items-start">
              <label className="w-28 pt-1.5 text-gray-600 leading-snug">
                每人最多领取数量限制
              </label>
              <div className="flex-1 space-y-3">
                <div className="flex items-center space-x-3">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="limit"
                      checked={limitType === 'limited'}
                      onChange={() => setLimitType('limited')}
                      className="text-[#10b981] accent-[#10b981]"
                    />
                    <span className="text-gray-700">有限制 最多领取</span>
                  </label>
                  <input
                    type="number"
                    value={maxPerUser}
                    onChange={(e) => setMaxPerUser(e.target.value)}
                    disabled={limitType !== 'limited'}
                    className="w-24 px-2.5 py-1.5 border border-gray-200 rounded-md text-gray-800 focus:outline-none focus:border-[#10b981] text-xs font-mono disabled:bg-gray-50"
                  />
                  <span className="text-gray-600">张</span>
                </div>

                <div>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="limit"
                      checked={limitType === 'unlimited'}
                      onChange={() => setLimitType('unlimited')}
                      className="text-[#10b981] accent-[#10b981]"
                    />
                    <span className="text-gray-700">无限制</span>
                  </label>
                </div>
              </div>
            </div>

            {/* 有效期 */}
            <div className="flex items-start">
              <label className="w-28 pt-1.5 text-gray-600">有效期</label>
              <div className="flex-1 space-y-3">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="validity"
                    checked={validityType === 'permanent'}
                    onChange={() => setValidityType('permanent')}
                    className="text-[#10b981] accent-[#10b981]"
                  />
                  <span className="text-gray-700">永久有效</span>
                </label>

                {/* 固定期限 */}
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="validity"
                      checked={validityType === 'fixed'}
                      onChange={() => setValidityType('fixed')}
                      className="text-[#10b981] accent-[#10b981]"
                    />
                    <span className="text-gray-700">固定期限</span>
                  </label>

                  {validityType === 'fixed' && (
                    <div className="pl-6 space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="flex items-center border border-gray-200 rounded-md px-2.5 py-1.5 bg-white space-x-2">
                          <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="text-gray-700 focus:outline-none text-xs"
                          />
                          <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        </div>
                        <div className="flex items-center border border-gray-200 rounded-md px-2.5 py-1.5 bg-white space-x-1">
                          <input
                            type="text"
                            value={startHour}
                            onChange={(e) => setStartHour(e.target.value)}
                            className="w-6 text-center text-xs"
                          />
                          <span>:</span>
                          <input
                            type="text"
                            value={startMinute}
                            onChange={(e) => setStartMinute(e.target.value)}
                            className="w-6 text-center text-xs"
                          />
                          <Clock className="w-3.5 h-3.5 text-gray-400 ml-1" />
                        </div>
                        <span className="text-gray-500">至</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <div className="flex items-center border border-gray-200 rounded-md px-2.5 py-1.5 bg-white space-x-2">
                          <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="text-gray-700 focus:outline-none text-xs"
                          />
                          <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        </div>
                        <div className="flex items-center border border-gray-200 rounded-md px-2.5 py-1.5 bg-white space-x-1">
                          <input
                            type="text"
                            value={endHour}
                            onChange={(e) => setEndHour(e.target.value)}
                            className="w-6 text-center text-xs"
                          />
                          <span>:</span>
                          <input
                            type="text"
                            value={endMinute}
                            onChange={(e) => setEndMinute(e.target.value)}
                            className="w-6 text-center text-xs"
                          />
                          <Clock className="w-3.5 h-3.5 text-gray-400 ml-1" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 领取后 N 天内有效 */}
                <div className="flex items-center space-x-2">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="validity"
                      checked={validityType === 'days'}
                      onChange={() => setValidityType('days')}
                      className="text-[#10b981] accent-[#10b981]"
                    />
                    <span className="text-gray-700">领取后</span>
                  </label>
                  <input
                    type="number"
                    value={validDays}
                    onChange={(e) => setValidDays(e.target.value)}
                    disabled={validityType !== 'days'}
                    className="w-20 px-2 py-1 border border-gray-200 rounded-md text-gray-800 text-xs text-center font-mono disabled:bg-gray-50"
                  />
                  <span className="text-gray-600">天 内有效</span>
                </div>
              </div>
            </div>

            {/* 指定商品可用 */}
            <div className="flex items-center">
              <label className="w-28 text-gray-600">指定商品可用</label>
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={specifyProduct}
                  onChange={(e) => setSpecifyProduct(e.target.checked)}
                  className="rounded text-[#10b981] accent-[#10b981]"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSpecifyProduct(true);
                    onNotice('已展开适老关怀商品及居家照护服务目录');
                  }}
                  className="text-[#10b981] hover:underline"
                >
                  +选择商品
                </button>
              </div>
            </div>

            {/* 指定客户可用 */}
            <div className="flex items-center">
              <label className="w-28 text-gray-600">指定客户可用</label>
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={specifyCustomer}
                  onChange={(e) => setSpecifyCustomer(e.target.checked)}
                  className="rounded text-[#10b981] accent-[#10b981]"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSpecifyCustomer(true);
                    onNotice('已展开长者标签与慢病风险人群选择器');
                  }}
                  className="text-[#10b981] hover:underline"
                >
                  +选择客户
                </button>
              </div>
            </div>

            {/* 优惠券类型 */}
            <div className="flex items-center">
              <label className="w-28 text-gray-600">优惠券类型</label>
              <div className="flex items-center space-x-6">
                {COUPON_TYPE_OPTIONS.map((option) => (
                  <label key={option} className="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" name="couponType" checked={couponType === option} onChange={() => setCouponType(option)} className="text-[#10b981] accent-[#10b981]" />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* 备注 (Image 3) */}
            <div className="flex items-start">
              <label className="w-28 pt-2 text-gray-600">备注</label>
              <div className="flex-1">
                <textarea
                  rows={3}
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="请输入"
                  className="w-full max-w-xl p-3 border border-gray-200 rounded-md text-gray-800 focus:outline-none focus:border-[#10b981] text-xs placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Form Actions */}
            <div className="pt-6 border-t border-gray-100 flex items-center space-x-3">
              <button
                type="submit"
                className="px-6 py-2 bg-[#10b981] text-white rounded-md hover:bg-[#059669] font-medium transition-colors"
              >
                保存
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className="px-6 py-2 bg-white border border-gray-200 text-gray-700 rounded-md hover:bg-gray-50 font-medium transition-colors"
              >
                返回
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // -----------------------------------------------------------------
  // VIEW: LIST (Matches Screenshot 1: 优惠券管理)
  // -----------------------------------------------------------------
  return (
    <div className="p-6 max-w-[1600px] mx-auto text-xs space-y-4">
      {/* Top Filter Card */}
      <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] space-y-4">
        <div className="flex items-center space-x-2 pb-2">
          <span className="w-1.5 h-4 bg-[#10b981] rounded-full"></span>
          <h1 className="text-sm font-semibold text-gray-800">优惠券管理</h1>
        </div>

        <CouponFilterBar
          statusFilter={statusFilter}
          typeFilter={typeFilter}
          scopeFilter={scopeFilter}
          scopeOptions={scopeOptions}
          keyword={keyword}
          onStatusChange={(v) => { setStatusFilter(v); setCurrentPage(1); }}
          onTypeChange={(v) => { setTypeFilter(v); setCurrentPage(1); }}
          onScopeChange={(v) => { setScopeFilter(v); setCurrentPage(1); }}
          onKeywordChange={(v) => { setKeyword(v); setCurrentPage(1); }}
          onSearch={() => onNotice(`已检索到 ${filteredCoupons.length} 张优惠券`)}
          onReset={() => {
            setStatusFilter('all'); setTypeFilter('all'); setScopeFilter('all');
            setKeyword(''); setCurrentPage(1);
            onNotice('已重置优惠券筛选条件');
          }}
        />
      </div>

      <CouponSummaryStrip summary={summary} filteredCount={filteredCoupons.length} />

      {/* Table Card */}
      <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)] space-y-4">
        {/* Action buttons: 新增 / 批量操作 */}
        <div className="flex items-center justify-end space-x-2.5">
          <button
            type="button"
            onClick={handleOpenCreate}
            className="px-4 py-1.5 bg-[#10b981] hover:bg-[#059669] text-white rounded-md font-medium transition-colors"
          >
            新增
          </button>
          <button
            type="button"
            onClick={handleBatchOperation}
            className="px-4 py-1.5 border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-md font-medium transition-colors"
          >
            批量操作
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-gray-500 font-normal">
                <th className="py-3 px-3 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={
                      paginatedCoupons.length > 0 &&
                      paginatedCoupons.every((c) => selectedIds.includes(c.id))
                    }
                    onChange={(e) => handleToggleSelectAll(e.target.checked)}
                    className="rounded text-[#10b981] accent-[#10b981]"
                  />
                </th>
                <th className="py-3 px-4 font-normal text-gray-600">优惠券名称</th>
                <th className="py-3 px-4 font-normal text-gray-600">状态</th>
                <th className="py-3 px-4 font-normal text-gray-600">内容</th>
                <th className="py-3 px-4 font-normal text-gray-600">适用范围</th>
                <th className="py-3 px-4 font-normal text-gray-600">适用客户</th>
                <th className="py-3 px-4 font-normal text-gray-600 font-mono">
                  领取数量/总数量
                </th>
                <th className="py-3 px-4 font-normal text-gray-600 font-mono">发布时间</th>
                <th className="py-3 px-4 font-normal text-gray-600 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paginatedCoupons.map((c) => {
                const isSelected = selectedIds.includes(c.id);
                return (
                  <tr
                    key={c.id}
                    className={`hover:bg-gray-50/70 transition-colors ${
                      isSelected ? 'bg-emerald-50/20' : ''
                    }`}
                  >
                    <td className="py-3.5 px-3 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleToggleSelect(c.id)}
                        className="rounded text-[#10b981] accent-[#10b981]"
                      />
                    </td>
                    <td className="py-3.5 px-4 font-medium text-gray-800">{c.name}</td>
                    <td className="py-3.5 px-4">
                      {(() => {
                        const effective = getEffectiveCouponStatus(c);
                        const color = effective === '可领用' ? 'text-[#10b981]' : effective === '已领完' ? 'text-amber-600' : 'text-gray-400';
                        const dot = effective === '可领用' ? 'bg-[#10b981]' : effective === '已领完' ? 'bg-amber-500' : 'bg-gray-300';
                        return (
                          <span className={`inline-flex items-center font-medium ${color}`}>
                            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${dot}`}></span>
                            {effective}
                          </span>
                        );
                      })()}
                    </td>
                    <td className="py-3.5 px-4 text-gray-700 font-mono">{c.content}</td>
                    <td className="py-3.5 px-4 text-gray-600">{c.scope}</td>
                    <td className="py-3.5 px-4 text-gray-600">{c.targetUser}</td>
                    <td className="py-3.5 px-4 text-gray-600 font-mono">
                      {c.claimedCount}/{c.totalCount}
                      <span className="text-gray-400">（{c.totalCount > 0 ? Math.round((c.claimedCount / c.totalCount) * 100) : 0}%）</span>
                    </td>
                    <td className="py-3.5 px-4 text-gray-600 font-mono">{c.publishTime}</td>
                    <td className="py-3.5 px-4 text-right space-x-3">
                      <button
                        type="button"
                        onClick={() => setViewMode('stats')}
                        className="text-[#10b981] hover:underline"
                      >
                        数据
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(c)}
                        className="text-[#10b981] hover:underline"
                      >
                        编辑
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(c)}
                        className="text-red-500 hover:underline"
                      >
                        删除
                      </button>
                    </td>
                  </tr>
                );
              })}
              {paginatedCoupons.length === 0 && (
                <tr>
                  <td colSpan={9} className="text-center py-10 text-gray-400">
                    暂无匹配的优惠券记录
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-xs text-gray-500">
          <div>
            共 <span className="font-semibold text-gray-800">{filteredCoupons.length}</span> 条
          </div>
          <div className="flex items-center space-x-2">
            <span>每页 {pageSize} 条</span>
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="p-1 rounded hover:bg-gray-100 disabled:opacity-30"
            >
              <ChevronsLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1 rounded hover:bg-gray-100 disabled:opacity-30"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-6 h-6 rounded text-xs flex items-center justify-center font-medium ${
                  currentPage === page
                    ? 'bg-[#10b981] text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1 rounded hover:bg-gray-100 disabled:opacity-30"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="p-1 rounded hover:bg-gray-100 disabled:opacity-30"
            >
              <ChevronsRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
