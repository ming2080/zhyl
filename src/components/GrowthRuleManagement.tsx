import React, { useMemo, useState } from 'react';
import { Check, CheckCircle2, RotateCcw, TrendingUp } from 'lucide-react';
import type { GrowthActivityKey } from '../types';
import {
  DEFAULT_GROWTH_RULE,
  GROWTH_ACTIVITY_ITEMS,
  describeGrowthRule,
} from '../data/growthRuleData';

interface GrowthRuleManagementProps {
  onNotice: (msg: string) => void;
}

export const GrowthRuleManagement: React.FC<GrowthRuleManagementProps> = ({ onNotice }) => {
  // 行为成长值（初始值取自成长值规则默认配置 src/data/growthRuleData.ts）
  const [activityEnabled, setActivityEnabled] = useState<Record<GrowthActivityKey, boolean>>(
    Object.fromEntries(
      DEFAULT_GROWTH_RULE.activities.map((item) => [item.key, item.enabled]),
    ) as Record<GrowthActivityKey, boolean>,
  );
  const [activityPoints, setActivityPoints] = useState<Record<GrowthActivityKey, string>>(
    Object.fromEntries(
      DEFAULT_GROWTH_RULE.activities.map((item) => [item.key, String(item.points)]),
    ) as Record<GrowthActivityKey, string>,
  );

  // Order acquisition rule
  const [orderRuleType, setOrderRuleType] = useState<'spend' | 'count'>(
    DEFAULT_GROWTH_RULE.orderRuleType,
  );
  const [spendAmount, setSpendAmount] = useState(String(DEFAULT_GROWTH_RULE.spendAmount));
  const [spendPoints, setSpendPoints] = useState(String(DEFAULT_GROWTH_RULE.spendPoints));
  const [orderCount, setOrderCount] = useState(String(DEFAULT_GROWTH_RULE.orderCount));
  const [orderPoints, setOrderPoints] = useState(String(DEFAULT_GROWTH_RULE.orderPoints));

  // Validity
  const [validityType, setValidityType] = useState<'permanent' | 'days'>(
    DEFAULT_GROWTH_RULE.validityType,
  );
  const [validityDays, setValidityDays] = useState(String(DEFAULT_GROWTH_RULE.validityDays));

  const [savedSuccess, setSavedSuccess] = useState(false);

  // 规则摘要随表单实时联动
  const ruleSummary = useMemo(
    () =>
      describeGrowthRule({
        activities: GROWTH_ACTIVITY_ITEMS.map((item) => ({
          ...item,
          enabled: activityEnabled[item.key],
          points: Number(activityPoints[item.key]) || 0,
        })),
        orderRuleType,
        spendAmount: Number(spendAmount) || 0,
        spendPoints: Number(spendPoints) || 0,
        orderCount: Number(orderCount) || 0,
        orderPoints: Number(orderPoints) || 0,
        validityType,
        validityDays: Number(validityDays) || 0,
      }),
    [
      activityEnabled,
      activityPoints,
      orderRuleType,
      spendAmount,
      spendPoints,
      orderCount,
      orderPoints,
      validityType,
      validityDays,
    ],
  );

  const handleReset = () => {
    setActivityEnabled(
      Object.fromEntries(
        DEFAULT_GROWTH_RULE.activities.map((item) => [item.key, item.enabled]),
      ) as Record<GrowthActivityKey, boolean>,
    );
    setActivityPoints(
      Object.fromEntries(
        DEFAULT_GROWTH_RULE.activities.map((item) => [item.key, String(item.points)]),
      ) as Record<GrowthActivityKey, string>,
    );
    setOrderRuleType(DEFAULT_GROWTH_RULE.orderRuleType);
    setSpendAmount(String(DEFAULT_GROWTH_RULE.spendAmount));
    setSpendPoints(String(DEFAULT_GROWTH_RULE.spendPoints));
    setOrderCount(String(DEFAULT_GROWTH_RULE.orderCount));
    setOrderPoints(String(DEFAULT_GROWTH_RULE.orderPoints));
    setValidityType(DEFAULT_GROWTH_RULE.validityType);
    setValidityDays(String(DEFAULT_GROWTH_RULE.validityDays));
    setSavedSuccess(false);
    onNotice('已恢复长者成长值规则默认值');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
    onNotice('已成功保存长者成长值规则配置，会员等级将依据新规则实时计算');
  };

  return (
    <div className="p-6 max-w-[1600px] mx-auto text-xs">
      <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] space-y-6">
        {/* Header */}
        <div className="flex items-center space-x-2.5 pb-5 border-b border-gray-100">
          <span className="w-1 h-4 bg-[#10b981] rounded-full"></span>
          <h1 className="text-sm font-semibold text-gray-800">成长值规则</h1>
        </div>

        <form onSubmit={handleSave} className="space-y-5 max-w-2xl">
          {/* 行为成长值：七项行为由数据层配置渲染 */}
          {GROWTH_ACTIVITY_ITEMS.map((item) => (
            <div key={item.key} className="flex items-center">
              <label className="w-24 text-gray-600">{item.label}</label>
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={activityEnabled[item.key]}
                  onChange={(e) =>
                    setActivityEnabled((prev) => ({ ...prev, [item.key]: e.target.checked }))
                  }
                  className="rounded text-[#10b981] accent-[#10b981]"
                />
                <span className="text-gray-600">获取</span>
                <input
                  type="number"
                  value={activityPoints[item.key]}
                  onChange={(e) =>
                    setActivityPoints((prev) => ({ ...prev, [item.key]: e.target.value }))
                  }
                  disabled={!activityEnabled[item.key]}
                  className="w-36 px-3 py-1.5 border border-gray-200 rounded-md text-gray-800 text-xs font-mono disabled:bg-gray-50 focus:outline-none focus:border-[#10b981]"
                />
              </div>
            </div>
          ))}

          {/* 订单获取规则 */}
          <div className="flex items-start pt-2">
            <label className="w-24 pt-2 text-gray-600">订单获取规则</label>
            <div className="flex-1 space-y-3">
              <div className="flex items-center space-x-3">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="orderRule"
                    checked={orderRuleType === 'spend'}
                    onChange={() => setOrderRuleType('spend')}
                    className="text-[#10b981] accent-[#10b981]"
                  />
                  <span className="text-gray-700">每消费</span>
                </label>
                <input
                  type="number"
                  value={spendAmount}
                  onChange={(e) => setSpendAmount(e.target.value)}
                  disabled={orderRuleType !== 'spend'}
                  className="w-28 px-3 py-1.5 border border-gray-200 rounded-md text-gray-800 text-xs font-mono disabled:bg-gray-50 focus:outline-none focus:border-[#10b981]"
                />
                <span className="text-gray-600">元 获取</span>
                <input
                  type="number"
                  value={spendPoints}
                  onChange={(e) => setSpendPoints(e.target.value)}
                  disabled={orderRuleType !== 'spend'}
                  className="w-28 px-3 py-1.5 border border-gray-200 rounded-md text-gray-800 text-xs font-mono disabled:bg-gray-50 focus:outline-none focus:border-[#10b981]"
                />
                <span className="text-gray-600">分</span>
              </div>

              <div className="flex items-center space-x-3">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="orderRule"
                    checked={orderRuleType === 'count'}
                    onChange={() => setOrderRuleType('count')}
                    className="text-[#10b981] accent-[#10b981]"
                  />
                  <span className="text-gray-700">每消费</span>
                </label>
                <span className="text-gray-600">笔 获取</span>
                <input
                  type="number"
                  value={orderPoints}
                  onChange={(e) => setOrderPoints(e.target.value)}
                  disabled={orderRuleType !== 'count'}
                  className="w-28 px-3 py-1.5 border border-gray-200 rounded-md text-gray-800 text-xs font-mono disabled:bg-gray-50 focus:outline-none focus:border-[#10b981]"
                />
                <span className="text-gray-600">分</span>
              </div>
            </div>
          </div>

          {/* 有效期 */}
          <div className="flex items-start pt-2">
            <label className="w-24 pt-1.5 text-gray-600">有效期</label>
            <div className="flex-1 space-y-3">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="growthValidity"
                  checked={validityType === 'permanent'}
                  onChange={() => setValidityType('permanent')}
                  className="text-[#10b981] accent-[#10b981]"
                />
                <span className="text-gray-700">永久有效</span>
              </label>

              <div className="flex items-center space-x-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="growthValidity"
                    checked={validityType === 'days'}
                    onChange={() => setValidityType('days')}
                    className="text-[#10b981] accent-[#10b981]"
                  />
                  <span className="text-gray-700">获取后</span>
                </label>
                <input
                  type="number"
                  value={validityDays}
                  onChange={(e) => setValidityDays(e.target.value)}
                  disabled={validityType !== 'days'}
                  className="w-24 px-3 py-1.5 border border-gray-200 rounded-md text-gray-800 text-xs font-mono disabled:bg-gray-50 focus:outline-none focus:border-[#10b981]"
                />
                <span className="text-gray-600">天 内有效</span>
              </div>
            </div>
          </div>

          {/* Bottom Save Action */}
          <div className="pt-6 border-t border-gray-100 flex items-center space-x-3">
            <button
              type="submit"
              className="px-6 py-2 bg-[#10b981] text-white rounded-md hover:bg-[#059669] font-medium transition-colors"
            >
              保存
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 border border-gray-200 text-gray-600 rounded-md hover:bg-gray-50 font-medium transition-colors flex items-center space-x-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>恢复默认</span>
            </button>
            {savedSuccess && (
              <span className="flex items-center text-emerald-600 space-x-1 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>成长值规则已更新并重新结算长者等级</span>
              </span>
            )}
          </div>
        </form>

        {/* 规则摘要：随表单实时联动 */}
        <div className="max-w-2xl bg-emerald-50/60 border border-emerald-100 rounded-lg p-4 space-y-1.5">
          <div className="flex items-center space-x-2 text-gray-800 font-medium">
            <TrendingUp className="w-4 h-4 text-[#10b981]" />
            <span>规则摘要</span>
          </div>
          {ruleSummary.map((line) => (
            <p key={line} className="flex items-center space-x-2 text-gray-600">
              <Check className="w-3.5 h-3.5 text-[#10b981] shrink-0" />
              <span>{line}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};
