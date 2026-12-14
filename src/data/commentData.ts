import type { CommentItem } from '../types';

// 评论管理页所属模块与状态筛选项（筛选下拉由数据层驱动，新增模块只改这里）
export const COMMENT_MODULES = ['健康资讯', '健康讲堂', '食谱管理', '疾病宝典', '养老机构'] as const;

export const COMMENT_STATUSES: CommentItem['status'][] = ['显示', '隐藏'];

// 评论管理页初始评论列表（与原页面初始展示一致）
export const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: 'CMT_001',
    publishTime: '2026-09-19 15:20:10',
    content: '我们也需要关注老年人的心理需求和生活质量，为他们提供更加全面和人性化的关怀和支持。',
    module: '健康资讯',
    targetTitle: '老年人如何控制血糖？',
    likesCount: 1001,
    commenterName: '小王',
    commenterAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    status: '显示',
  },
  {
    id: 'CMT_002',
    publishTime: '2026-09-18 11:05:00',
    content: '这篇文章写得太详细了，对我们家老人的秋季饮食搭配有极大参考价值！感谢专家。',
    module: '健康资讯',
    targetTitle: '秋季老年人防凉防感冒指南',
    likesCount: 85,
    commenterName: '张大爷',
    commenterAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    status: '显示',
  },
  {
    id: 'CMT_003',
    publishTime: '2026-09-17 16:40:12',
    content: '视频里教练讲解的太极拳动作呼吸要领非常清晰，每天早晨都跟练一会，身体感觉轻快多了。',
    module: '健康讲堂',
    targetTitle: '太极拳二十四式全套跟练教学',
    likesCount: 142,
    commenterName: '陈阿姨',
    commenterAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    status: '显示',
  },
  {
    id: 'CMT_004',
    publishTime: '2026-09-16 09:12:30',
    content: '请问高血压合并糖尿病患者的低盐食谱，这道虾仁蒸蛋可以作为主菜每周吃几次？',
    module: '食谱管理',
    targetTitle: '虾仁蒸蛋',
    likesCount: 38,
    commenterName: '刘医生',
    commenterAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    status: '显示',
  },
  {
    id: 'CMT_005',
    publishTime: '2026-09-14 14:15:00',
    content: '了解到了很多关于胃溃疡的日常调理方法，避免辛辣刺激，感谢平台分享这么实用的知识！',
    module: '疾病宝典',
    targetTitle: '胃溃疡',
    likesCount: 64,
    commenterName: '赵阿姨',
    commenterAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80',
    status: '显示',
  },
  {
    id: 'CMT_006',
    publishTime: '2026-09-12 10:30:00',
    content: '朝阳店的医护与无障碍设施很完善，工作态度也非常好，家里的老人住在那里我们很放心。',
    module: '养老机构',
    targetTitle: '金慧福养老机构（朝阳店）',
    likesCount: 92,
    commenterName: '李先生',
    commenterAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
    status: '隐藏',
  },
];

export interface CommentSummary {
  total: number;
  visibleCount: number;
  hiddenCount: number;
  totalLikes: number;
  moduleCount: number;
  commenterCount: number;
}

// 由评论数据层派生的汇总统计：评论总数、显示 / 隐藏数、累计点赞、覆盖模块数与评论人数
export const computeCommentSummary = (commentList: CommentItem[]): CommentSummary => {
  let visibleCount = 0;
  let hiddenCount = 0;
  let totalLikes = 0;
  const modules = new Set<string>();
  const commenters = new Set<string>();
  commentList.forEach((item) => {
    if (item.status === '显示') {
      visibleCount += 1;
    } else {
      hiddenCount += 1;
    }
    totalLikes += item.likesCount;
    modules.add(item.module);
    commenters.add(item.commenterName);
  });
  return {
    total: commentList.length,
    visibleCount,
    hiddenCount,
    totalLikes,
    moduleCount: modules.size,
    commenterCount: commenters.size,
  };
};
