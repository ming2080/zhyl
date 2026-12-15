import type { LectureTagItem, LectureVideoItem } from '../types';

// 健康讲堂视频状态筛选项（筛选下拉由数据层驱动，新增状态只改这里）
export const LECTURE_VIDEO_STATUSES: LectureVideoItem['status'][] = ['已发布', '草稿'];

// 新增视频表单默认值（封面与默认标签由数据层统一维护）
export const DEFAULT_LECTURE_COVER =
  'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=200&auto=format&fit=crop&q=80';
export const DEFAULT_LECTURE_TAGS = ['老年健康', '健康饮食'];

// 健康讲堂初始视频列表（与原页面初始展示一致）
export const INITIAL_LECTURE_VIDEOS: LectureVideoItem[] = [
  {
    id: 'LEC_001',
    title: '老年人如何科学合理地补充维生素与微量元素？',
    tags: ['老年健康', '健康饮食'],
    likesCount: 1001,
    collectsCount: 210,
    sharesCount: 100,
    commentsCount: 6,
    updater: '李明明',
    lastUpdateTime: '2026-09-15 10:09:09',
    status: '已发布',
    coverImage: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=200&auto=format&fit=crop&q=80',
    videoUrl: 'https://example.com/video/vitamin.mp4',
    intro: '特邀营养科主任详细拆解老年人体内微量元素吸收机制与补钙指南。',
  },
  {
    id: 'LEC_002',
    title: '太极拳二十四式全套跟练教学（分解动作带读）',
    tags: ['健身运动', '中医养生'],
    likesCount: 850,
    collectsCount: 190,
    sharesCount: 85,
    commentsCount: 12,
    updater: '张教练',
    lastUpdateTime: '2026-09-13 14:20:00',
    status: '已发布',
    coverImage: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=200&auto=format&fit=crop&q=80',
    videoUrl: 'https://example.com/video/taichi.mp4',
    intro: '适合高龄长者打基功的太极教程，修身养性，增强平衡力。',
  },
  {
    id: 'LEC_003',
    title: '老年高血压居家血压监测注意事项与误区辟谣',
    tags: ['慢病管理', '老年健康'],
    likesCount: 620,
    collectsCount: 140,
    sharesCount: 70,
    commentsCount: 8,
    updater: '陈医师',
    lastUpdateTime: '2026-09-10 09:30:00',
    status: '已发布',
    coverImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=200&auto=format&fit=crop&q=80',
    videoUrl: 'https://example.com/video/bp.mp4',
    intro: '正确使用袖带式血压计，记录晨起与睡前双峰曲线。',
  },
  {
    id: 'LEC_004',
    title: '健身气功·八段锦完整动作要领与呼吸配合实操',
    tags: ['中医养生', '健身运动'],
    likesCount: 1420,
    collectsCount: 310,
    sharesCount: 180,
    commentsCount: 24,
    updater: '李明明',
    lastUpdateTime: '2026-09-07 16:00:00',
    status: '已发布',
    coverImage: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=200&auto=format&fit=crop&q=80',
    videoUrl: 'https://example.com/video/baduanjin.mp4',
    intro: '柔和缓慢，圆活连贯，松紧结合，动静相兼。',
  },
  {
    id: 'LEC_005',
    title: '膝关节退行性病变的日常防范与居家康复操',
    tags: ['慢病管理', '老年健康'],
    likesCount: 510,
    collectsCount: 115,
    sharesCount: 45,
    commentsCount: 5,
    updater: '赵医生',
    lastUpdateTime: '2026-09-03 11:10:00',
    status: '已发布',
    coverImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&auto=format&fit=crop&q=80',
    videoUrl: 'https://example.com/video/knee.mp4',
    intro: '保护关节软骨，加强股四头肌力量锻炼。',
  },
];

// 健康讲堂初始标签列表（与原页面初始展示一致）
export const INITIAL_LECTURE_TAGS: LectureTagItem[] = [
  {
    id: 'LTAG_001',
    name: '健康饮食',
    videoCount: 500,
    updater: '李明明',
    lastUpdateTime: '2026-09-18 10:09:09',
    status: '启用',
  },
  {
    id: 'LTAG_002',
    name: '老年健康',
    videoCount: 450,
    updater: '李明明',
    lastUpdateTime: '2026-09-16 15:20:00',
    status: '启用',
  },
  {
    id: 'LTAG_003',
    name: '中医养生',
    videoCount: 380,
    updater: '李明明',
    lastUpdateTime: '2026-09-13 09:40:00',
    status: '启用',
  },
  {
    id: 'LTAG_004',
    name: '健身运动',
    videoCount: 310,
    updater: '李明明',
    lastUpdateTime: '2026-09-09 11:15:00',
    status: '启用',
  },
  {
    id: 'LTAG_005',
    name: '慢病管理',
    videoCount: 280,
    updater: '李明明',
    lastUpdateTime: '2026-09-05 14:00:00',
    status: '启用',
  },
];

export interface LectureVideoSummary {
  total: number;
  publishedCount: number;
  draftCount: number;
  totalLikes: number;
  totalCollects: number;
  tagCount: number;
}

// 由视频数据层派生的汇总统计：视频总数、已发布 / 草稿数、累计点赞与收藏、覆盖标签数
export const computeLectureVideoSummary = (videoList: LectureVideoItem[]): LectureVideoSummary => {
  let publishedCount = 0;
  let draftCount = 0;
  let totalLikes = 0;
  let totalCollects = 0;
  const tagNames = new Set<string>();
  videoList.forEach((item) => {
    if (item.status === '已发布') {
      publishedCount += 1;
    } else {
      draftCount += 1;
    }
    totalLikes += item.likesCount;
    totalCollects += item.collectsCount;
    item.tags.forEach((tag) => tagNames.add(tag));
  });
  return {
    total: videoList.length,
    publishedCount,
    draftCount,
    totalLikes,
    totalCollects,
    tagCount: tagNames.size,
  };
};

export interface LectureTagSummary {
  total: number;
  enabledCount: number;
  disabledCount: number;
  totalVideoCount: number;
}

// 由标签数据层派生的汇总统计：标签总数、启用 / 禁用数、关联视频总数
export const computeLectureTagSummary = (tagList: LectureTagItem[]): LectureTagSummary => {
  let enabledCount = 0;
  let disabledCount = 0;
  let totalVideoCount = 0;
  tagList.forEach((item) => {
    if (item.status === '启用') {
      enabledCount += 1;
    } else {
      disabledCount += 1;
    }
    totalVideoCount += item.videoCount;
  });
  return {
    total: tagList.length,
    enabledCount,
    disabledCount,
    totalVideoCount,
  };
};
