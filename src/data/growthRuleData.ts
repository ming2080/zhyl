import type { GrowthActivityRule, GrowthRuleConfig } from '../types';

// 长者成长值规则默认值（与成长值规则页初始展示一致）
export const DEFAULT_GROWTH_RULE: GrowthRuleConfig = {
  activities: [
    { key: 'register', label: '注册', enabled: true, points: 100 },
    { key: 'login', label: '登录', enabled: true, points: 100 },
    { key: 'like', label: '点赞', enabled: true, points: 100 },
    { key: 'fav', label: '收藏', enabled: true, points: 100 },
    { key: 'share', label: '分享', enabled: true, points: 100 },
    { key: 'comment', label: '评论', enabled: true, points: 100 },
    { key: 'post', label: '发布动态', enabled: true, points: 100 },
  ],
  orderRuleType: 'spend',
  spendAmount: 1000,
  spendPoints: 100,
  orderCount: 1,
  orderPoints: 50,
  validityType: 'permanent',
  validityDays: 365,
};

// 七项行为成长值配置（渲染顺序与成长值规则页一致）
export const GROWTH_ACTIVITY_ITEMS: GrowthActivityRule[] = DEFAULT_GROWTH_RULE.activities;

// 按当前规则配置生成摘要文案，供成长值规则页实时预览
export function describeGrowthRule(config: GrowthRuleConfig): string[] {
  const enabled = config.activities.filter((item) => item.enabled);
  const activity =
    enabled.length > 0
      ? `行为成长值：${enabled.map((item) => `${item.label}${item.points}分`).join('、')}`
      : '行为成长值：七项行为均未开启';
  const order =
    config.orderRuleType === 'spend'
      ? `订单成长值：每消费 ${config.spendAmount} 元获取 ${config.spendPoints} 分`
      : `订单成长值：每消费 ${config.orderCount} 笔获取 ${config.orderPoints} 分`;
  const validity =
    config.validityType === 'permanent'
      ? '成长值永久有效'
      : `成长值获取后 ${config.validityDays} 天内有效`;
  return [activity, order, validity];
}
