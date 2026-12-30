import type {
  ActivePage,
  ServiceRatioItem,
  TrendDataPoint,
  UserTagItem,
  WorkbenchDonutSegment,
  WorkbenchSummary,
  WorkbenchTrendAxis,
} from '../types';
import {
  TOP_PRODUCTS,
  TOP_STAFF,
  USER_TAGS,
  USER_TREND_DATA,
} from './mockData';

// 快捷入口路由：标题须与 QUICK_ENTRANCES 的 title 一一对应（「全部用户」此前误写为「用户列表」导致点不进去）
export const WORKBENCH_QUICK_ROUTES: Record<string, ActivePage> = {
  '全部用户': 'user_list',
  '报告管理': 'user_reports',
  '会话': 'msg_chat',
  '全部订单': 'trade_all_orders',
  '工单管理': 'service_work_orders',
  '审核管理': 'service_staff_audit',
  '售后管理': 'trade_after_sales',
  '动态管理': 'ops_life_dynamics',
};

// 趋势图画布尺寸与留白，组件只读配置不再写死数字
export const WORKBENCH_TREND_CHART = {
  width: 960,
  height: 220,
  paddingX: 60,
  paddingTop: 25,
  paddingBottom: 40,
} as const;

// KPI 迷你柱状图：每根柱的高度档位与颜色由数据层维护，组件循环渲染
export const WORKBENCH_KPI_BARS: Record<
  'yellow-bar' | 'purple-bar',
  { heightClass: string; colorClass: string }[]
> = {
  'yellow-bar': [
    { heightClass: 'h-6', colorClass: 'bg-[#fed7aa]' },
    { heightClass: 'h-10', colorClass: 'bg-[#f59e0b]' },
    { heightClass: 'h-8', colorClass: 'bg-[#fbbf24]' },
    { heightClass: 'h-5', colorClass: 'bg-[#fde68a]' },
    { heightClass: 'h-4', colorClass: 'bg-[#fef3c7]' },
  ],
  'purple-bar': [
    { heightClass: 'h-3', colorClass: 'bg-[#e0e7ff]' },
    { heightClass: 'h-5', colorClass: 'bg-[#c7d2fe]' },
    { heightClass: 'h-7', colorClass: 'bg-[#a5b4fc]' },
    { heightClass: 'h-10', colorClass: 'bg-[#6366f1]' },
    { heightClass: 'h-9', colorClass: 'bg-[#818cf8]' },
  ],
};

// 汇总条卡片定义：数值随明细推导，卡片顺序与后缀在此统一维护
export const WORKBENCH_SUMMARY_CARDS: {
  key: keyof WorkbenchSummary;
  label: string;
  suffix?: string;
}[] = [
  { key: 'trendTotal', label: '周期新增用户合计', suffix: '人' },
  { key: 'trendPeak', label: '单日新增峰值', suffix: '人' },
  { key: 'trendAverage', label: '单日新增均值', suffix: '人' },
  { key: 'tagTotal', label: '用户标签标注合计', suffix: '人次' },
  { key: 'topProductOrders', label: 'TOP商品支付订单合计', suffix: '单' },
  { key: 'topStaffOrders', label: 'TOP人员服务工单合计', suffix: '单' },
];

// 趋势统计周期由数据首尾日期推导，不再在页面写死日期区间
export function getWorkbenchTrendPeriod(
  data: TrendDataPoint[] = USER_TREND_DATA,
): string {
  if (data.length === 0) return '';
  return `${data[0].date} ~ ${data[data.length - 1].date}`;
}

// 默认高亮点取周期内最低点（与原页面默认凸显谷值的效果一致，但由数据推导）
export function getWorkbenchDefaultTrendIndex(
  data: TrendDataPoint[] = USER_TREND_DATA,
): number {
  if (data.length === 0) return 0;
  return data.reduce(
    (minIndex, point, index) =>
      point.value < data[minIndex].value ? index : minIndex,
    0,
  );
}

// 纵轴上下限按 500 取整包住数据极值，刻度自上而下每 500 一档
export function getWorkbenchTrendAxis(
  data: TrendDataPoint[] = USER_TREND_DATA,
): WorkbenchTrendAxis {
  const step = 500;
  const values = data.map((d) => d.value);
  const min = Math.floor(Math.min(...values) / step) * step;
  const max = Math.ceil(Math.max(...values) / step) * step;
  const ticks: number[] = [];
  for (let tick = max; tick >= min; tick -= step) ticks.push(tick);
  return { min, max, ticks };
}

// 标签进度条宽度按人数占最高标签人数的比例推导，与右侧人数口径一致
export function getWorkbenchTagBarWidth(
  tag: UserTagItem,
  tags: UserTagItem[] = USER_TAGS,
): number {
  const maxCount = Math.max(...tags.map((t) => t.count), 1);
  return Math.round((tag.count / maxCount) * 100);
}

// 环图分段：弧长与起始偏移按占比累计推导，颜色直接取数据层定义
export function getWorkbenchDonutSegments(
  ratios: ServiceRatioItem[],
  radius = 35,
): WorkbenchDonutSegment[] {
  const circumference = 2 * Math.PI * radius;
  let consumed = 0;
  return ratios.map((item) => {
    const arc = (item.ratio / 100) * circumference;
    const segment: WorkbenchDonutSegment = {
      name: item.name,
      ratio: item.ratio,
      color: item.color,
      dashArray: `${arc.toFixed(2)} ${circumference.toFixed(2)}`,
      dashOffset: -consumed,
    };
    consumed += arc;
    return segment;
  });
}

// 工作台汇总：趋势、标签与两张排行表的合计/峰值/均值全部由明细推导
export function getWorkbenchSummary(): WorkbenchSummary {
  const trendTotal = USER_TREND_DATA.reduce((sum, d) => sum + d.value, 0);
  return {
    trendTotal,
    trendPeak: Math.max(...USER_TREND_DATA.map((d) => d.value)),
    trendAverage:
      USER_TREND_DATA.length === 0
        ? 0
        : Math.round(trendTotal / USER_TREND_DATA.length),
    tagTotal: USER_TAGS.reduce((sum, tag) => sum + tag.count, 0),
    topProductOrders: TOP_PRODUCTS.reduce(
      (sum, prod) => sum + prod.orderCount,
      0,
    ),
    topStaffOrders: TOP_STAFF.reduce(
      (sum, staff) => sum + staff.workOrderCount,
      0,
    ),
  };
}
