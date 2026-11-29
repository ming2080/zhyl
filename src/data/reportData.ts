import type { ReportItem } from '../types';

// 报告管理页初始报告列表（与原页面初始展示一致）
export const INITIAL_REPORTS_DATA: ReportItem[] = [
  {
    id: 'rep-101',
    uploadTime: '2026-09-19 17:42',
    user: {
      name: '小王',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80',
    },
    name: '常规血脂全套化验生化分析',
    type: '体检报告',
    source: '后台上传',
    uploader: '李明明',
    workOrderNo: 'GD20260919013',
    reportDate: '2026-09-19',
  },
  {
    id: 'rep-102',
    uploadTime: '2026-09-19 14:15',
    user: {
      name: '高素琴',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    },
    name: '24小时动态心电图(Holter)监测报告',
    type: '专科筛查',
    source: '智能设备同步',
    uploader: '张主管',
    workOrderNo: 'GD20260919008',
    reportDate: '2026-09-19',
  },
  {
    id: 'rep-103',
    uploadTime: '2026-09-19 10:23',
    user: {
      name: '钱宏业',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    },
    name: '双能X射线骨密度(DXA)及跌倒风险评估',
    type: '评估报告',
    source: '机构检测',
    uploader: '李明明',
    workOrderNo: 'GD20260918023',
    reportDate: '2026-09-18',
  },
  {
    id: 'rep-104',
    uploadTime: '2026-09-18 16:30',
    user: {
      name: '周金凤',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    },
    name: '糖化血红蛋白(HbA1c)与胰岛功能测定',
    type: '检验报告',
    source: '医院互联',
    uploader: '陈医生',
    workOrderNo: 'GD20260918015',
    reportDate: '2026-09-18',
  },
  {
    id: 'rep-105',
    uploadTime: '2026-09-18 11:05',
    user: {
      name: '何国栋',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    },
    name: '头颅核磁共振(MRI)平扫及血管筛查报告',
    type: '影像报告',
    source: '后台上传',
    uploader: '赵护师',
    workOrderNo: 'GD20260917042',
    reportDate: '2026-09-17',
  },
  {
    id: 'rep-106',
    uploadTime: '2026-09-17 15:20',
    user: {
      name: '许桂兰',
      avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=120&q=80',
    },
    name: '多导睡眠呼吸监测(PSG)分析报告',
    type: '评估报告',
    source: '智能设备同步',
    uploader: '孙助理',
    workOrderNo: 'GD20260916021',
    reportDate: '2026-09-16',
  },
  {
    id: 'rep-107',
    uploadTime: '2026-09-16 14:40',
    user: {
      name: '孙建华',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=120&q=80',
    },
    name: '肺功能通气测试与慢阻肺早期筛查',
    type: '专科筛查',
    source: '机构检测',
    uploader: '王芳',
    workOrderNo: 'GD20260915019',
    reportDate: '2026-09-15',
  },
  {
    id: 'rep-108',
    uploadTime: '2026-09-15 09:50',
    user: {
      name: '赵立诚',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80',
    },
    name: '颈动脉彩色多普勒超声斑块检查报告',
    type: '影像报告',
    source: '后台上传',
    uploader: '李明明',
    workOrderNo: 'GD20260914006',
    reportDate: '2026-09-14',
  },
  {
    id: 'rep-109',
    uploadTime: '2026-09-14 16:10',
    user: {
      name: '张伯伯',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&q=80',
    },
    name: '简易精神状态检查(MMSE)认知筛查',
    type: '评估报告',
    source: '机构检测',
    uploader: '刘主管',
    workOrderNo: 'GD20260913018',
    reportDate: '2026-09-13',
  },
  {
    id: 'rep-110',
    uploadTime: '2026-09-12 11:30',
    user: {
      name: '郑秀荣',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80',
    },
    name: '慢病联合管理第三季度综合随访报告',
    type: '随访报告',
    source: '后台上传',
    uploader: '赵护师',
    workOrderNo: 'GD20260911027',
    reportDate: '2026-09-11',
  },
  {
    id: 'rep-111',
    uploadTime: '2026-09-10 10:00',
    user: {
      name: '陈培元',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
    },
    name: '肾功能五项与尿微量白蛋白化验分析',
    type: '检验报告',
    source: '医院互联',
    uploader: '陈医生',
    workOrderNo: 'GD20260909003',
    reportDate: '2026-09-09',
  },
  {
    id: 'rep-112',
    uploadTime: '2026-09-08 15:45',
    user: {
      name: '冯桂香',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80',
    },
    name: '术后关节活动度与步态平衡康复评定',
    type: '评估报告',
    source: '社区网格录入',
    uploader: '王芳',
    workOrderNo: 'GD20260907011',
    reportDate: '2026-09-07',
  },
];

// 报告类型下拉选项（与原页面筛选选项一致）
export const REPORT_TYPES = ['体检报告', '检验报告', '评估报告', '影像报告', '专科筛查', '随访报告'];

// 上传弹窗所属用户下拉选项（与原页面一致）
export const REPORT_UPLOAD_USERS = [
  { name: '小王', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80' },
  { name: '高素琴', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80' },
  { name: '钱宏业', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
  { name: '周金凤', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
  { name: '何国栋', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' },
  { name: '许桂兰', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=120&q=80' },
];

// 上传弹窗关联工单下拉选项（与原页面一致）
export const REPORT_WORK_ORDERS = [
  'GD20260919013 (常规生化巡查工单)',
  'GD20260919008 (心电动态跟踪工单)',
  'GD20260918023 (防跌倒上门评估工单)',
  'GD20260918015 (慢病血糖专访工单)',
  'GD20260917042 (影像会诊专案工单)',
];

export interface ReportStats {
  total: number;
  typeCounts: Record<string, number>;
  sourceCounts: Record<string, number>;
}

// 由报告数据层派生的汇总统计：报告总数、各类型报告数、各来源报告数
export const computeReportStats = (reports: ReportItem[]): ReportStats => {
  const typeCounts: Record<string, number> = {};
  const sourceCounts: Record<string, number> = {};
  reports.forEach((report) => {
    typeCounts[report.type] = (typeCounts[report.type] ?? 0) + 1;
    sourceCounts[report.source] = (sourceCounts[report.source] ?? 0) + 1;
  });
  return {
    total: reports.length,
    typeCounts,
    sourceCounts,
  };
};
