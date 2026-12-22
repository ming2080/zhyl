import type { InstitutionItem, InstitutionStatus, InstitutionTagItem, InstitutionTagStatus } from '../types';

// 机构管理页数据层：机构 / 标签初始数据、筛选与表单共用选项、汇总派生
export const INSTITUTION_STATUS_OPTIONS: InstitutionStatus[] = ['已发布', '草稿'];
export const INSTITUTION_TAG_STATUS_OPTIONS: InstitutionTagStatus[] = ['启用', '禁用'];
export const DEFAULT_INSTITUTION_COVER =
  'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=200&auto=format&fit=crop&q=80';
export const DEFAULT_INSTITUTION_BUSINESS_HOURS = '08:00 - 20:00';
export const DEFAULT_INSTITUTION_FEATURE_TAGS = ['24小时监护', '特殊护理'];

// 历史数据里机构特色标签写作「24h监护」、标签库写作「24小时监护」，归一后才能真实关联计数
export const normalizeInstitutionFeatureTag = (tag: string): string =>
  tag.trim() === '24h监护' ? '24小时监护' : tag.trim();

export const countLinkedInstitutions = (institutions: InstitutionItem[], tagName: string): number =>
  institutions.filter((item) =>
    item.featureTags.some((tag) => normalizeInstitutionFeatureTag(tag) === normalizeInstitutionFeatureTag(tagName)),
  ).length;

export interface InstitutionSummary {
  total: number;
  publishedCount: number;
  draftCount: number;
  featureTagCount: number;
  totalShares: number;
  totalCollects: number;
}

export const summarizeInstitutions = (institutions: InstitutionItem[]): InstitutionSummary => ({
  total: institutions.length,
  publishedCount: institutions.filter((item) => item.status === '已发布').length,
  draftCount: institutions.filter((item) => item.status === '草稿').length,
  featureTagCount: new Set(
    institutions.flatMap((item) => item.featureTags.map(normalizeInstitutionFeatureTag)),
  ).size,
  totalShares: institutions.reduce((sum, item) => sum + item.sharesCount, 0),
  totalCollects: institutions.reduce((sum, item) => sum + item.collectsCount, 0),
});

export interface InstitutionTagSummary {
  total: number;
  enabledCount: number;
  disabledCount: number;
  totalInstitutionCount: number;
  linkedInstitutionCount: number;
}

export const summarizeInstitutionTags = (
  tags: InstitutionTagItem[],
  institutions: InstitutionItem[],
): InstitutionTagSummary => ({
  total: tags.length,
  enabledCount: tags.filter((tag) => tag.status === '启用').length,
  disabledCount: tags.filter((tag) => tag.status === '禁用').length,
  totalInstitutionCount: tags.reduce((sum, tag) => sum + tag.institutionCount, 0),
  // 本页机构实际命中的标签关联数，随机构增删改与特色标签勾选联动
  linkedInstitutionCount: tags.reduce((sum, tag) => sum + countLinkedInstitutions(institutions, tag.name), 0),
});

export const INITIAL_INSTITUTIONS: InstitutionItem[] = [
  {
    id: 'INST_001',
    name: '金慧福养老机构（朝阳店）',
    featureTags: ['24小时监护', '特殊护理', '日间照料'],
    sharesCount: 100,
    collectsCount: 35,
    status: '已发布',
    updater: '李明明',
    lastUpdateTime: '2026-09-19 10:09:09',
    coverImage: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=200&auto=format&fit=crop&q=80',
    businessHours: '08:00 - 20:00',
    address: '北京市朝阳区北苑路88号院',
    phone: '010-88886666',
    detailHtml: '<p>拥有专业护理团队与现代化生活娱乐设施，为高龄长者提供舒适温馨的养护家园。</p>',
  },
  {
    id: 'INST_002',
    name: '泰康之家·燕园高级养老社区',
    featureTags: ['医养结合', '康复训练', '24小时监护'],
    sharesCount: 180,
    collectsCount: 62,
    status: '已发布',
    updater: '张主管',
    lastUpdateTime: '2026-09-17 15:30:00',
    coverImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=200&auto=format&fit=crop&q=80',
    businessHours: '24小时全天候',
    address: '北京市昌平区南头村泰康路1号',
    phone: '010-66778899',
    detailHtml: '<p>大规模、全功能、医养结合的高品质养老社区，配有二级康复医院。</p>',
  },
  {
    id: 'INST_003',
    name: '亲和源老年公寓（浦东店）',
    featureTags: ['日间照料', '心理疏导'],
    sharesCount: 125,
    collectsCount: 41,
    status: '已发布',
    updater: '李明明',
    lastUpdateTime: '2026-09-14 09:40:00',
    coverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=200&auto=format&fit=crop&q=80',
    businessHours: '08:00 - 18:00',
    address: '上海市浦东新区秀浦路2555号',
    phone: '021-55443322',
    detailHtml: '<p>以会员制为特色的老年社群公寓，丰富文娱活动与居家式照料服务。</p>',
  },
  {
    id: 'INST_004',
    name: '松堂关怀医院与护理院',
    featureTags: ['临终关怀', '特殊护理'],
    sharesCount: 90,
    collectsCount: 28,
    status: '已发布',
    updater: '王主管',
    lastUpdateTime: '2026-09-10 11:15:00',
    coverImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=200&auto=format&fit=crop&q=80',
    businessHours: '24小时全天候',
    address: '北京市朝阳区管庄东里',
    phone: '010-51234567',
    detailHtml: '<p>国内首家临终关怀医院，注重尊严与舒缓疗护。</p>',
  },
  {
    id: 'INST_005',
    name: '乐成养老·双井恭和苑',
    featureTags: ['认知症照护', '24小时监护'],
    sharesCount: 150,
    collectsCount: 55,
    status: '已发布',
    updater: '李明明',
    lastUpdateTime: '2026-09-05 16:00:00',
    coverImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=200&auto=format&fit=crop&q=80',
    businessHours: '24小时全天候',
    address: '北京市朝阳区双井广渠门外大街1号',
    phone: '010-87654321',
    detailHtml: '<p>直营连锁高品质养老机构，专注于失能失智长者的精细化照护。</p>',
  },
];

export const INITIAL_INSTITUTION_TAGS: InstitutionTagItem[] = [
  {
    id: 'ITAG_001',
    name: '24小时监护',
    institutionCount: 500,
    updater: '李明明',
    lastUpdateTime: '2026-09-18 10:09:09',
    status: '启用',
  },
  {
    id: 'ITAG_002',
    name: '特殊护理',
    institutionCount: 380,
    updater: '李明明',
    lastUpdateTime: '2026-09-16 14:30:00',
    status: '启用',
  },
  {
    id: 'ITAG_003',
    name: '康复训练',
    institutionCount: 290,
    updater: '李明明',
    lastUpdateTime: '2026-09-14 11:00:00',
    status: '启用',
  },
  {
    id: 'ITAG_004',
    name: '临终关怀',
    institutionCount: 150,
    updater: '李明明',
    lastUpdateTime: '2026-09-11 09:20:00',
    status: '启用',
  },
  {
    id: 'ITAG_005',
    name: '认知症照护',
    institutionCount: 220,
    updater: '李明明',
    lastUpdateTime: '2026-09-08 16:45:00',
    status: '启用',
  },
  {
    id: 'ITAG_006',
    name: '日间照料',
    institutionCount: 310,
    updater: '李明明',
    lastUpdateTime: '2026-09-04 10:15:00',
    status: '启用',
  },
];
