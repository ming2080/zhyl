import type { AlarmEvent, AlarmHandleStatus, AlarmSeverity, AlarmSummary, VideoCamera } from '../types';

// 视频监控页摄像头列表（与原页面初始展示一致）
export const VIDEO_CAMERAS: VideoCamera[] = [
  {
    id: 'CAM-01',
    name: '康乐家园3栋502 - 客厅起居区',
    status: '实时监测中',
    aiStatus: '正常',
    elder: '高素琴 (82岁)',
    bgGradient: 'from-slate-800 to-slate-900',
    monitorNote: '姿态监测算法运行中 · 0 跌倒风险',
  },
  {
    id: 'CAM-02',
    name: '金色家园2栋301 - 卧室床边区域',
    status: '实时监测中',
    aiStatus: '毫米波跌倒检测中',
    elder: '钱宏业 (79岁)',
    bgGradient: 'from-slate-800 to-slate-900',
    monitorNote: '姿态监测算法运行中 · 0 跌倒风险',
  },
  {
    id: 'CAM-03',
    name: '颐和雅苑5栋603 - 洗手间门口通道',
    status: '实时监测中',
    aiStatus: '防滑滞留监控中',
    elder: '周金凤 (85岁)',
    bgGradient: 'from-slate-800 to-slate-900',
    monitorNote: '姿态监测算法运行中 · 0 跌倒风险',
  },
  {
    id: 'CAM-04',
    name: '文景华庭6栋801 - 阳台活动监测点',
    status: '实时监测中',
    aiStatus: '安全围栏守护中',
    elder: '许桂兰 (83岁)',
    bgGradient: 'from-slate-800 to-slate-900',
    monitorNote: '姿态监测算法运行中 · 0 跌倒风险',
  },
];

export interface VideoMonitoringStats {
  total: number;
  onlineCount: number;
  aiStatusCounts: Record<string, number>;
}

// 由摄像头数据层派生的汇总统计：摄像头总数、在线路数、各 AI 监测状态路数
export const computeVideoMonitoringStats = (cameras: VideoCamera[]): VideoMonitoringStats => {
  const aiStatusCounts: Record<string, number> = {};
  let onlineCount = 0;
  cameras.forEach((camera) => {
    if (camera.status === '实时监测中') {
      onlineCount += 1;
    }
    aiStatusCounts[camera.aiStatus] = (aiStatusCounts[camera.aiStatus] ?? 0) + 1;
  });
  return {
    total: cameras.length,
    onlineCount,
    aiStatusCounts,
  };
};

// ---- 安防告警：筛选选项、徽章样式与汇总（数据层统一维护） ----

export const ALARM_SEVERITY_OPTIONS: { value: AlarmSeverity; label: string }[] = [
  { value: '高危', label: '高危预警' },
  { value: '中度', label: '中度异常' },
  { value: '一般提醒', label: '一般提醒' },
];

export const ALARM_HANDLE_STATUS_OPTIONS: AlarmHandleStatus[] = [
  '已处置核实',
  '护工处理中',
  '待确认',
];

export const ALARM_SEVERITY_BADGE_STYLES: Record<AlarmSeverity, string> = {
  '高危': 'bg-rose-50 text-rose-700 border-rose-200',
  '中度': 'bg-amber-50 text-amber-700 border-amber-200',
  '一般提醒': 'bg-blue-50 text-blue-700 border-blue-200',
};

export const ALARM_HANDLE_BADGE_STYLES: Record<AlarmHandleStatus, string> = {
  '已处置核实': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  '护工处理中': 'bg-amber-50 text-amber-700 border-amber-200',
  '待确认': 'bg-rose-50 text-rose-700 border-rose-200',
};

export const ALARM_SUMMARY_CARDS: { key: keyof AlarmSummary; label: string; suffix: string }[] = [
  { key: 'total', label: '筛选后告警', suffix: '项' },
  { key: 'high', label: '高危预警', suffix: '项' },
  { key: 'medium', label: '中度异常', suffix: '项' },
  { key: 'reminder', label: '一般提醒', suffix: '项' },
  { key: 'resolved', label: '已处置核实', suffix: '项' },
  { key: 'pending', label: '待确认', suffix: '项' },
  { key: 'handling', label: '护工处理中', suffix: '项' },
  { key: 'resolvedRate', label: '处置核实率', suffix: '' },
];

// 由（筛选后）告警列表实时汇总：改筛选或点复核后汇总条随之联动
export function getAlarmSummary(list: AlarmEvent[]): AlarmSummary {
  const resolved = list.filter((a) => a.handleStatus === '已处置核实').length;
  return {
    total: list.length,
    high: list.filter((a) => a.severity === '高危').length,
    medium: list.filter((a) => a.severity === '中度').length,
    reminder: list.filter((a) => a.severity === '一般提醒').length,
    resolved,
    handling: list.filter((a) => a.handleStatus === '护工处理中').length,
    pending: list.filter((a) => a.handleStatus === '待确认').length,
    resolvedRate: list.length === 0 ? '—' : `${((resolved / list.length) * 100).toFixed(1)}%`,
  };
}

// 告警触发日期区间由数据推导，不再写死月份范围
export function getAlarmDateRange(list: AlarmEvent[]): string {
  if (list.length === 0) return '暂无数据';
  const dates = list.map((a) => a.triggerTime.slice(0, 10)).sort();
  const min = dates[0];
  const max = dates[dates.length - 1];
  return min === max ? max : `${max} 至 ${min}`;
}
