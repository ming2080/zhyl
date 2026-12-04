export interface TagItem {
  id: string;
  name: string;
  type: '自动标签' | '手动标签';
  userCount: number;
  updater: string;
  updateTime: string;
  status: boolean; // true = 启用, false = 停用
  conditionRule?: {
    matchType: 'all' | 'any';
    buyCountEnabled: boolean;
    buyCountMin: string;
    buyCountMax: string;
    buyAmountEnabled: boolean;
    buyAmountMin: string;
    buyAmountMax: string;
    productEnabled: boolean;
    selectedProducts: string[];
  };
}

// 标签管理页初始标签列表（与原页面初始展示一致）
export const INITIAL_TAGS: TagItem[] = [
  {
    id: 'tag-01',
    name: '慢性病',
    type: '自动标签',
    userCount: 320,
    updater: '李明明',
    updateTime: '2026-09-19 16:35:20',
    status: true,
  },
  {
    id: 'tag-02',
    name: '高血压预警',
    type: '自动标签',
    userCount: 268,
    updater: '王芳',
    updateTime: '2026-09-19 14:12:08',
    status: true,
  },
  {
    id: 'tag-03',
    name: '糖尿病照护',
    type: '自动标签',
    userCount: 215,
    updater: '张建国',
    updateTime: '2026-09-19 10:09:09',
    status: true,
  },
  {
    id: 'tag-04',
    name: '独居高龄',
    type: '手动标签',
    userCount: 184,
    updater: '陈晓华',
    updateTime: '2026-09-18 17:45:30',
    status: true,
  },
  {
    id: 'tag-05',
    name: '骨质疏松防跌',
    type: '自动标签',
    userCount: 156,
    updater: '赵云',
    updateTime: '2026-09-18 11:20:15',
    status: true,
  },
  {
    id: 'tag-06',
    name: '长护险定点',
    type: '手动标签',
    userCount: 142,
    updater: '孙倩',
    updateTime: '2026-09-17 15:30:40',
    status: true,
  },
  {
    id: 'tag-07',
    name: '脑梗恢复期',
    type: '手动标签',
    userCount: 128,
    updater: '刘洋',
    updateTime: '2026-09-16 09:18:22',
    status: true,
  },
  {
    id: 'tag-08',
    name: '认知障碍筛查',
    type: '自动标签',
    userCount: 95,
    updater: '周伟',
    updateTime: '2026-09-15 14:05:10',
    status: true,
  },
  {
    id: 'tag-09',
    name: '助餐特需配餐',
    type: '手动标签',
    userCount: 84,
    updater: '钱佳',
    updateTime: '2026-09-14 11:42:00',
    status: true,
  },
  {
    id: 'tag-10',
    name: '优质消费会员',
    type: '自动标签',
    userCount: 76,
    updater: '吴敏',
    updateTime: '2026-09-13 16:20:00',
    status: true,
  },
  {
    id: 'tag-11',
    name: '居家失能特护',
    type: '手动标签',
    userCount: 68,
    updater: '李明明',
    updateTime: '2026-09-11 10:15:30',
    status: true,
  },
  {
    id: 'tag-12',
    name: '助听与言语关爱',
    type: '手动标签',
    userCount: 52,
    updater: '王芳',
    updateTime: '2026-09-08 14:50:12',
    status: true,
  },
  {
    id: 'tag-13',
    name: '术后心脑休养',
    type: '手动标签',
    userCount: 45,
    updater: '张建国',
    updateTime: '2026-09-05 09:30:00',
    status: false,
  },
  {
    id: 'tag-14',
    name: '社区自理活跃',
    type: '自动标签',
    userCount: 38,
    updater: '陈晓华',
    updateTime: '2026-09-02 11:00:00',
    status: true,
  },
];

// 标签新建 / 编辑表单中「购买指定商品」弹窗的可选商品
export const AVAILABLE_TAG_PRODUCTS: string[] = [
  '长者定制无糖高钙燕麦乳 (礼盒装)',
  '便携式智能毫米波防跌倒雷达监测仪',
  '腕式全自动血氧心率睡眠健康手环',
  '居家适老化防滑助力安全扶手套组',
  '特级长护险居家上门助浴与护理月卡',
  '中医理疗温经通络经络艾灸养生包',
];

export interface TagSummary {
  total: number;
  enabledCount: number;
  disabledCount: number;
  autoCount: number;
  manualCount: number;
  coveredUsers: number;
}

// 由标签数据层派生的汇总统计：标签总数、启用 / 停用数、自动 / 手动数、覆盖用户总数
export const computeTagSummary = (tags: TagItem[]): TagSummary => {
  let enabledCount = 0;
  let autoCount = 0;
  let manualCount = 0;
  let coveredUsers = 0;
  tags.forEach((tag) => {
    if (tag.status) {
      enabledCount += 1;
    }
    if (tag.type === '自动标签') {
      autoCount += 1;
    } else {
      manualCount += 1;
    }
    coveredUsers += tag.userCount;
  });
  return {
    total: tags.length,
    enabledCount,
    disabledCount: tags.length - enabledCount,
    autoCount,
    manualCount,
    coveredUsers,
  };
};
