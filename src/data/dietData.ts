import type { DietTagItem, RecipeItem, RecipeStatus } from '../types';

// 膳食管理页数据层：食谱 / 标签初始数据与筛选、表单共用的选项配置
export const RECIPE_STATUS_OPTIONS: RecipeStatus[] = ['已发布', '草稿', '已下架'];
export const RECIPE_CATEGORY_OPTIONS = ['早餐', '午餐', '晚餐', '降压餐', '减脂餐'] as const;
export const DIET_TAG_STATUS_OPTIONS = ['启用', '禁用'] as const;
export const DEFAULT_RECIPE_COVER =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&auto=format&fit=crop&q=80';

export const INITIAL_RECIPES: RecipeItem[] = [
  {
    id: 'REC_001',
    title: '虾仁蒸蛋',
    category: '午餐',
    tags: ['低盐', '低糖'],
    sharesCount: 100,
    collectsCount: 35,
    status: '已发布',
    updater: '李明明',
    lastUpdateTime: '2026-09-19 10:09:09',
    coverImage: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&auto=format&fit=crop&q=80',
    detailHtml: '<p>软嫩可口，高蛋白低胆固醇，适合中老年人日常食用。</p>',
  },
  {
    id: 'REC_002',
    title: '银耳莲子红枣羹',
    category: '早餐',
    tags: ['低糖', '易消化'],
    sharesCount: 142,
    collectsCount: 52,
    status: '已发布',
    updater: '张建国',
    lastUpdateTime: '2026-09-18 15:30:00',
    coverImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=200&auto=format&fit=crop&q=80',
    detailHtml: '<p>滋阴润肺，小火慢炖出胶，软糯香甜。</p>',
  },
  {
    id: 'REC_003',
    title: '清蒸清江黄花鱼',
    category: '晚餐',
    tags: ['高蛋白', '低脂'],
    sharesCount: 88,
    collectsCount: 29,
    status: '已发布',
    updater: '李明明',
    lastUpdateTime: '2026-09-17 09:12:34',
    coverImage: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=200&auto=format&fit=crop&q=80',
    detailHtml: '<p>肉质细腻，富含不饱和脂肪酸，助益心血管健康。</p>',
  },
  {
    id: 'REC_004',
    title: '山药铁棍排骨养生汤',
    category: '午餐',
    tags: ['易消化', '高钙'],
    sharesCount: 215,
    collectsCount: 81,
    status: '已发布',
    updater: '王芳',
    lastUpdateTime: '2026-09-15 14:20:10',
    coverImage: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=200&auto=format&fit=crop&q=80',
    detailHtml: '<p>健脾养胃，文火炖煮2小时，汤浓肉烂。</p>',
  },
  {
    id: 'REC_005',
    title: '降压香芹炒香干',
    category: '午餐',
    tags: ['低盐', '降压'],
    sharesCount: 67,
    collectsCount: 19,
    status: '已发布',
    updater: '陈主任',
    lastUpdateTime: '2026-09-12 11:05:22',
    coverImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&auto=format&fit=crop&q=80',
    detailHtml: '<p>富含膳食纤维与芹菜素，清爽利口。</p>',
  },
  {
    id: 'REC_006',
    title: '有机燕麦紫薯红豆粥',
    category: '早餐',
    tags: ['低糖', '高纤'],
    sharesCount: 190,
    collectsCount: 64,
    status: '已发布',
    updater: '李明明',
    lastUpdateTime: '2026-09-08 16:00:00',
    coverImage: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=200&auto=format&fit=crop&q=80',
    detailHtml: '<p>粗细搭配，稳定血糖，促进肠道蠕动。</p>',
  },
  {
    id: 'REC_007',
    title: '枸杞当归蒸清远鸡腿',
    category: '晚餐',
    tags: ['高蛋白', '滋补'],
    sharesCount: 112,
    collectsCount: 40,
    status: '草稿',
    updater: '张建国',
    lastUpdateTime: '2026-09-03 08:45:11',
    coverImage: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=200&auto=format&fit=crop&q=80',
    detailHtml: '<p>药食同源，补气养血，温和不燥。</p>',
  },
];

export const INITIAL_TAGS: DietTagItem[] = [
  {
    id: 'TAG_001',
    name: '低糖',
    recipeCount: 200,
    updater: '李明明',
    lastUpdateTime: '2026-09-18 10:09:09',
    status: '启用',
  },
  {
    id: 'TAG_002',
    name: '低盐',
    recipeCount: 185,
    updater: '王芳',
    lastUpdateTime: '2026-09-17 14:20:00',
    status: '启用',
  },
  {
    id: 'TAG_003',
    name: '高蛋白',
    recipeCount: 142,
    updater: '张建国',
    lastUpdateTime: '2026-09-16 11:30:15',
    status: '启用',
  },
  {
    id: 'TAG_004',
    name: '易消化',
    recipeCount: 98,
    updater: '李明明',
    lastUpdateTime: '2026-09-14 09:10:00',
    status: '启用',
  },
  {
    id: 'TAG_005',
    name: '高钙',
    recipeCount: 120,
    updater: '陈主任',
    lastUpdateTime: '2026-09-10 16:00:00',
    status: '启用',
  },
  {
    id: 'TAG_006',
    name: '低脂',
    recipeCount: 76,
    updater: '王芳',
    lastUpdateTime: '2026-09-06 15:12:00',
    status: '启用',
  },
  {
    id: 'TAG_007',
    name: '降压膳食',
    recipeCount: 64,
    updater: '张建国',
    lastUpdateTime: '2026-09-02 08:30:00',
    status: '禁用',
  },
];

export interface RecipeSummary {
  total: number;
  publishedCount: number;
  draftCount: number;
  offlineCount: number;
  totalShares: number;
  totalCollects: number;
}

export interface DietTagSummary {
  total: number;
  enabledCount: number;
  disabledCount: number;
  totalRecipeCount: number;
}

// 汇总数值全部由当前列表派生，增删改后自动联动
export const deriveRecipeSummary = (recipes: RecipeItem[]): RecipeSummary => ({
  total: recipes.length,
  publishedCount: recipes.filter((r) => r.status === '已发布').length,
  draftCount: recipes.filter((r) => r.status === '草稿').length,
  offlineCount: recipes.filter((r) => r.status === '已下架').length,
  totalShares: recipes.reduce((sum, r) => sum + r.sharesCount, 0),
  totalCollects: recipes.reduce((sum, r) => sum + r.collectsCount, 0),
});

export const deriveDietTagSummary = (tags: DietTagItem[]): DietTagSummary => ({
  total: tags.length,
  enabledCount: tags.filter((t) => t.status === '启用').length,
  disabledCount: tags.filter((t) => t.status === '禁用').length,
  totalRecipeCount: tags.reduce((sum, t) => sum + t.recipeCount, 0),
});
