import type { VideoCamera } from '../types';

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
