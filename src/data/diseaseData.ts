import type { DiseaseCategoryItem, DiseaseCategoryStatus, DiseaseItem, DiseaseStatus } from '../types';

// 疾病管理页数据层：疾病 / 分类初始数据、筛选与表单共用选项、汇总派生
export const DISEASE_STATUS_OPTIONS: DiseaseStatus[] = ['已发布', '草稿'];
export const DISEASE_CATEGORY_STATUS_OPTIONS: DiseaseCategoryStatus[] = ['启用', '禁用'];
export const DEFAULT_DISEASE_CATEGORY = '消化内科';

export const INITIAL_DISEASES: DiseaseItem[] = [
  {
    id: 'DIS_001',
    name: '胃溃疡',
    category: '消化内科',
    sharesCount: 100,
    collectsCount: 35,
    status: '已发布',
    updater: '李明明',
    lastUpdateTime: '2026-09-17 10:09:09',
    intro: '胃粘膜被胃酸和胃蛋白酶消化形成的炎性缺损。',
    symptoms: '胃痛、腹胀、反酸、嗳气、食欲减退。',
    complications: '胃出血、胃穿孔、幽门梗阻。',
    treatments: '抑酸剂、胃粘膜保护剂、幽门螺杆菌根除治疗。',
  },
  {
    id: 'DIS_002',
    name: '原发性高血压',
    category: '心血管内科',
    sharesCount: 240,
    collectsCount: 82,
    status: '已发布',
    updater: '陈医生',
    lastUpdateTime: '2026-09-16 15:20:00',
    intro: '以体循环动脉血压增高为主要特征的常见慢性病。',
    symptoms: '头晕、头痛、心悸、耳鸣、后颈部不适。',
    complications: '脑卒中、冠心病、肾功能衰竭。',
    treatments: '低盐饮食、规律运动、长效降压药长期规范服用。',
  },
  {
    id: 'DIS_003',
    name: '原发性骨质疏松症',
    category: '骨科',
    sharesCount: 180,
    collectsCount: 56,
    status: '已发布',
    updater: '李明明',
    lastUpdateTime: '2026-09-14 11:10:00',
    intro: '骨量减少、骨微结构破坏，导致骨脆性增加易发生骨折。',
    symptoms: '腰背疼痛、身高缩短、驼背、轻微碰撞易发生骨折。',
    complications: '髋部骨折、脊柱压缩性骨折。',
    treatments: '补充钙剂与维生素D、抗骨吸收药物治疗。',
  },
  {
    id: 'DIS_004',
    name: '2型糖尿病',
    category: '普通内科',
    sharesCount: 310,
    collectsCount: 120,
    status: '已发布',
    updater: '张主任',
    lastUpdateTime: '2026-09-11 09:30:00',
    intro: '胰岛素抵抗和胰岛素分泌相对不足引起的代谢性疾病。',
    symptoms: '多饮、多食、多尿、体重减轻、疲乏无力。',
    complications: '糖尿病视网膜病变、糖尿病足、肾病。',
    treatments: '饮食控制、适量运动、口服降糖药或胰岛素注射。',
  },
  {
    id: 'DIS_005',
    name: '脑卒中（中风恢复期）',
    category: '神经内科',
    sharesCount: 130,
    collectsCount: 45,
    status: '已发布',
    updater: '李明明',
    lastUpdateTime: '2026-09-07 14:00:00',
    intro: '急性脑血液循环障碍导致的局部脑功能缺陷。',
    symptoms: '肢体偏瘫、口眼歪斜、言语不清、吞咽困难。',
    complications: '肺部感染、下肢静脉血栓、关节挛缩。',
    treatments: '早期康复训练、二级预防用药、心理疏导。',
  },
  {
    id: 'DIS_006',
    name: '慢性阻塞性肺疾病（慢阻肺）',
    category: '普通内科',
    sharesCount: 95,
    collectsCount: 28,
    status: '草稿',
    updater: '王医师',
    lastUpdateTime: '2026-09-03 16:15:00',
    intro: '一种具有气流受限特征的可以预防和治疗的疾病。',
    symptoms: '慢性咳嗽、咳痰、气短或呼吸困难。',
    complications: '慢性肺源性心脏病、呼吸衰竭。',
    treatments: '戒烟、吸入支气管舒张剂、呼吸功能锻炼。',
  },
];

export const INITIAL_DISEASE_CATEGORIES: DiseaseCategoryItem[] = [
  {
    id: 'DCAT_008',
    sortOrder: 8,
    name: '儿科',
    diseaseCount: 100,
    updater: '李明明',
    lastUpdateTime: '2026-09-18 10:09:09',
    status: '启用',
  },
  {
    id: 'DCAT_007',
    sortOrder: 7,
    name: '妇产科',
    diseaseCount: 100,
    updater: '李明明',
    lastUpdateTime: '2026-09-17 16:20:00',
    status: '启用',
  },
  {
    id: 'DCAT_006',
    sortOrder: 6,
    name: '普通内科',
    diseaseCount: 100,
    updater: '李明明',
    lastUpdateTime: '2026-09-15 14:00:00',
    status: '启用',
  },
  {
    id: 'DCAT_005',
    sortOrder: 5,
    name: '皮肤科',
    diseaseCount: 100,
    updater: '李明明',
    lastUpdateTime: '2026-09-12 11:30:00',
    status: '启用',
  },
  {
    id: 'DCAT_004',
    sortOrder: 4,
    name: '消化内科',
    diseaseCount: 100,
    updater: '李明明',
    lastUpdateTime: '2026-09-09 09:15:00',
    status: '启用',
  },
  {
    id: 'DCAT_003',
    sortOrder: 3,
    name: '神经内科',
    diseaseCount: 100,
    updater: '李明明',
    lastUpdateTime: '2026-09-06 15:40:00',
    status: '启用',
  },
  {
    id: 'DCAT_002',
    sortOrder: 2,
    name: '骨科',
    diseaseCount: 100,
    updater: '李明明',
    lastUpdateTime: '2026-09-04 10:00:00',
    status: '启用',
  },
  {
    id: 'DCAT_001',
    sortOrder: 1,
    name: '心血管内科',
    diseaseCount: 100,
    updater: '李明明',
    lastUpdateTime: '2026-09-02 13:20:00',
    status: '启用',
  },
];

export interface DiseaseSummary {
  total: number;
  publishedCount: number;
  draftCount: number;
  categoryCount: number;
  totalShares: number;
  totalCollects: number;
}

export interface DiseaseCategorySummary {
  total: number;
  enabledCount: number;
  disabledCount: number;
  totalDiseaseCount: number;
  linkedDiseaseCount: number;
}

// 分类下拉由分类列表与疾病实际所属分类共同派生，新增分类或疾病后自动出现
export const deriveDiseaseCategoryOptions = (
  categories: DiseaseCategoryItem[],
  diseases: DiseaseItem[]
): string[] => {
  const names = new Set<string>();
  [...categories].sort((a, b) => a.sortOrder - b.sortOrder).forEach((c) => names.add(c.name));
  diseases.forEach((d) => names.add(d.category));
  return [...names];
};

// 更新时间区间过滤：起止可只填一端，日期按天比较（含边界）
export const isDiseaseInDateRange = (lastUpdateTime: string, dateStart: string, dateEnd: string): boolean => {
  const day = lastUpdateTime.slice(0, 10);
  if (dateStart && day < dateStart) return false;
  if (dateEnd && day > dateEnd) return false;
  return true;
};

export const deriveDiseaseSummary = (diseases: DiseaseItem[]): DiseaseSummary => ({
  total: diseases.length,
  publishedCount: diseases.filter((d) => d.status === '已发布').length,
  draftCount: diseases.filter((d) => d.status === '草稿').length,
  categoryCount: new Set(diseases.map((d) => d.category)).size,
  totalShares: diseases.reduce((sum, d) => sum + d.sharesCount, 0),
  totalCollects: diseases.reduce((sum, d) => sum + d.collectsCount, 0),
});

export const deriveDiseaseCategorySummary = (
  categories: DiseaseCategoryItem[],
  diseases: DiseaseItem[]
): DiseaseCategorySummary => ({
  total: categories.length,
  enabledCount: categories.filter((c) => c.status === '启用').length,
  disabledCount: categories.filter((c) => c.status === '禁用').length,
  totalDiseaseCount: categories.reduce((sum, c) => sum + c.diseaseCount, 0),
  linkedDiseaseCount: diseases.filter((d) => categories.some((c) => c.name === d.category)).length,
});
