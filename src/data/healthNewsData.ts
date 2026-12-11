import type { HealthNewsItem } from '../types';

// 健康资讯管理页初始资讯列表（与原页面初始展示一致）
export const INITIAL_NEWS: HealthNewsItem[] = [
  {
    id: 'NEWS_001',
    title: '老年人秋季如何科学平稳控制血糖？专家给您提个醒',
    publishTime: '2026-09-18 10:09:09',
    likesCount: 1001,
    collectsCount: 210,
    sharesCount: 100,
    commentsCount: 6,
    publisher: '李明明',
    status: '已发布',
    coverImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=200&auto=format&fit=crop&q=80',
    detailHtml: '<p>秋季气温骤降，人体胰岛素分泌发生变化，老年糖尿病患者需要从饮食、运动、用药三个维度进行科学调理。</p>',
  },
  {
    id: 'NEWS_002',
    title: '秋季防凉防感冒全攻略：老年人必看的六大保健细节',
    publishTime: '2026-09-17 14:30:00',
    likesCount: 856,
    collectsCount: 180,
    sharesCount: 85,
    commentsCount: 12,
    publisher: '张医师',
    status: '已发布',
    coverImage: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=200&auto=format&fit=crop&q=80',
    detailHtml: '<p>适时添衣保暖，保持室内通风，多喝温开水，适度锻炼提高呼吸道免疫力。</p>',
  },
  {
    id: 'NEWS_003',
    title: '预防骨质疏松的科学饮食之道：高钙与维生素D搭配',
    publishTime: '2026-09-15 11:15:20',
    likesCount: 620,
    collectsCount: 145,
    sharesCount: 92,
    commentsCount: 8,
    publisher: '陈主任',
    status: '已发布',
    coverImage: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=200&auto=format&fit=crop&q=80',
    detailHtml: '<p>补充钙质不仅靠喝牛奶，日常多晒太阳促成维生素D合成也是关键关键要素。</p>',
  },
  {
    id: 'NEWS_004',
    title: '老年人睡眠障碍的自我调理策略与心理抚慰指南',
    publishTime: '2026-09-12 09:40:00',
    likesCount: 1240,
    collectsCount: 310,
    sharesCount: 150,
    commentsCount: 15,
    publisher: '李明明',
    status: '已发布',
    coverImage: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=200&auto=format&fit=crop&q=80',
    detailHtml: '<p>打造舒适睡眠环境，睡前烫脚放松，避免睡前高度兴奋与繁重思考。</p>',
  },
  {
    id: 'NEWS_005',
    title: '高血压患者晨起“三不要”：避开血压骤升的高危时段',
    publishTime: '2026-09-08 16:20:10',
    likesCount: 930,
    collectsCount: 225,
    sharesCount: 110,
    commentsCount: 9,
    publisher: '赵健康',
    status: '已发布',
    coverImage: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=200&auto=format&fit=crop&q=80',
    detailHtml: '<p>晨起动作宜缓，切忌猛然起床，忌立刻剧烈运动，忌用力排便。</p>',
  },
  {
    id: 'NEWS_006',
    title: '社区开展金秋送健康义诊讲座：免费测血压血糖',
    publishTime: '2026-09-03 10:00:00',
    likesCount: 450,
    collectsCount: 95,
    sharesCount: 40,
    commentsCount: 4,
    publisher: '李明明',
    status: '草稿',
    coverImage: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=200&auto=format&fit=crop&q=80',
    detailHtml: '<p>邀请三甲医院专家团队亲临现场，为社区老同志解答日常健康困惑。</p>',
  },
];

export interface NewsSummary {
  total: number;
  publishedCount: number;
  draftCount: number;
  offlineCount: number;
  totalLikes: number;
  totalComments: number;
}

// 由资讯数据层派生的汇总统计：资讯总数、已发布 / 草稿 / 已下架数、累计点赞与累计评论
export const computeNewsSummary = (newsList: HealthNewsItem[]): NewsSummary => {
  let publishedCount = 0;
  let draftCount = 0;
  let offlineCount = 0;
  let totalLikes = 0;
  let totalComments = 0;
  newsList.forEach((item) => {
    if (item.status === '已发布') {
      publishedCount += 1;
    } else if (item.status === '草稿') {
      draftCount += 1;
    } else {
      offlineCount += 1;
    }
    totalLikes += item.likesCount;
    totalComments += item.commentsCount;
  });
  return {
    total: newsList.length,
    publishedCount,
    draftCount,
    offlineCount,
    totalLikes,
    totalComments,
  };
};
