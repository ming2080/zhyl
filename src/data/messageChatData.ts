import type {
  ChatContact,
  ChatContactFilter,
  ChatMessage,
  ChatProduct,
  ChatSummary,
} from '../types';

// 客服会话数据层：联系人、历史消息与可推荐商品统一维护，
// 累计订单数 / 消费金额不再写死，一律由订单列表推导，避免与明细对不上。

export const CHAT_STAFF_AVATAR =
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=120&q=80';

// 会话列表筛选选项（全部 / 仅未读）
export const CHAT_CONTACT_FILTER_OPTIONS: { value: ChatContactFilter; label: string }[] = [
  { value: 'all', label: '全部会话' },
  { value: 'unread', label: '仅未读' },
];

export const INITIAL_CHAT_CONTACTS: ChatContact[] = [
  {
    id: 'contact-01',
    name: '小王',
    nickname: '笑看人生',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80',
    lastMessage: '您好',
    time: '09:09',
    unreadCount: 3,
    tags: ['高血压', '糖尿病', '多次购买'],
    orders: [
      {
        id: 'ord-01',
        status: '已完成',
        title: '日常清洁 2小时1人急速清洁全...',
        orderTime: '2026-09-15 14:12:07',
        amount: '300.00',
        image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=120&q=80',
      },
      {
        id: 'ord-02',
        status: '已完成',
        title: '居家助浴 适老专业洗护防滑指导...',
        orderTime: '2026-09-12 14:12:07',
        amount: '300.00',
        image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=120&q=80',
      },
      {
        id: 'ord-03',
        status: '已完成',
        title: '慢病随访 血糖血压多导监测服务...',
        orderTime: '2026-09-08 10:20:15',
        amount: '404.00',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=120&q=80',
      },
    ],
  },
  {
    id: 'contact-02',
    name: '刘小华',
    nickname: '清风徐来',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
    lastMessage: '请问您要咨询什么问题呢？',
    time: '09:09',
    tags: ['骨质疏松', '防跌倒特护'],
    orders: [
      {
        id: 'ord-04',
        status: '已完成',
        title: '防跌倒评估 卫生间安全扶手安装...',
        orderTime: '2026-09-17 11:30:00',
        amount: '299.00',
        image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=120&q=80',
      },
      {
        id: 'ord-05',
        status: '已完成',
        title: '长者骨密度超声筛查上门服务...',
        orderTime: '2026-09-10 16:00:00',
        amount: '299.00',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=120&q=80',
      },
    ],
  },
  {
    id: 'contact-03',
    name: '赵丽珍',
    nickname: '夕阳红霞',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    lastMessage: '299元',
    time: '09:09',
    tags: ['冠心病', '高龄独居'],
    orders: [
      {
        id: 'ord-06',
        status: '已完成',
        title: '动态心电图监测 48小时居家佩戴...',
        orderTime: '2026-09-16 09:45:10',
        amount: '299.00',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=120&q=80',
      },
    ],
  },
  {
    id: 'contact-04',
    name: '王小倩',
    nickname: '知足常乐',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    lastMessage: '好的',
    time: '09:09',
    tags: ['脑梗恢复期', '长护险定点'],
    orders: [
      {
        id: 'ord-07',
        status: '已完成',
        title: '偏瘫肢体被动康复理疗上门指导...',
        orderTime: '2026-09-18 15:20:00',
        amount: '450.00',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=120&q=80',
      },
      {
        id: 'ord-08',
        status: '已完成',
        title: '智能防走失定位手环配置与绑定...',
        orderTime: '2026-09-13 10:15:00',
        amount: '380.00',
        image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=120&q=80',
      },
    ],
  },
];

export const CHAT_PRODUCTS: ChatProduct[] = [
  {
    id: 'prod-01',
    title: '日常清洁 2小时1人急速清洁全...',
    price: '599.00',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=120&q=80',
  },
  {
    id: 'prod-02',
    title: '助医陪诊 半日门诊专人全程陪护...',
    price: '299.00',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=120&q=80',
  },
  {
    id: 'prod-03',
    title: '适老化上门助浴与防跌倒环境评估...',
    price: '199.00',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=120&q=80',
  },
  {
    id: 'prod-04',
    title: '家庭医生慢病季度健康照护卡...',
    price: '880.00',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=120&q=80',
  },
  {
    id: 'prod-05',
    title: '智能生命体征监测床垫租赁服务...',
    price: '360.00',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=120&q=80',
  },
  {
    id: 'prod-06',
    title: '康复师上门脑梗偏瘫肢体运动指导...',
    price: '450.00',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=120&q=80',
  },
];

export const INITIAL_CHAT_MESSAGES: Record<string, ChatMessage[]> = {
    'contact-01': [
      { id: 'm1', sender: 'staff', time: '10:10', text: '您好！' },
      { id: 'm2', sender: 'user', time: '10:10', text: '请问康复项目适合多大年龄的老人？' },
      { id: 'm3', sender: 'staff', time: '10:10', text: '60-80岁' },
    ],
    'contact-02': [
      { id: 'm4', sender: 'staff', time: '09:09', text: '您好，这里是康养医护中心客服，请问您要咨询什么问题呢？' },
    ],
    'contact-03': [
      { id: 'm5', sender: 'user', time: '09:09', text: '请问动态心电图预约费用是多少？' },
      { id: 'm6', sender: 'staff', time: '09:09', text: '299元' },
    ],
    'contact-04': [
      { id: 'm7', sender: 'staff', time: '09:08', text: '明天上午9点护工刘师傅将上门协助康复训练，请您做好准备。' },
      { id: 'm8', sender: 'user', time: '09:09', text: '好的' },
    ],
};

// 单个联系人累计订单数与消费金额：由其订单明细求和推导
export const getContactTotals = (contact: ChatContact) => ({
  orderCount: contact.orders.length,
  totalSpent: contact.orders.reduce((sum, ord) => sum + (Number(ord.amount) || 0), 0),
});

// 金额统一保留两位小数展示
export const formatChatMoney = (amount: number): string => amount.toFixed(2);

// 会话搜索：姓名、昵称、最后一条消息与标签均可命中；可再叠加仅未读筛选
export const filterChatContacts = (
  contacts: ChatContact[],
  keyword: string,
  filter: ChatContactFilter,
): ChatContact[] => {
  const q = keyword.trim().toLowerCase();
  return contacts.filter((c) => {
    if (filter === 'unread' && !(c.unreadCount && c.unreadCount > 0)) return false;
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.nickname.toLowerCase().includes(q) ||
      c.lastMessage.toLowerCase().includes(q) ||
      c.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  });
};

// 商品搜索：按标题过滤
export const filterChatProducts = (products: ChatProduct[], keyword: string): ChatProduct[] => {
  const q = keyword.trim().toLowerCase();
  if (!q) return products;
  return products.filter((p) => p.title.toLowerCase().includes(q));
};

// 会话页汇总：随联系人未读状态、筛选结果与订单数据联动
export const summarizeChat = (
  contacts: ChatContact[],
  filteredContacts: ChatContact[],
): ChatSummary => ({
  totalContacts: contacts.length,
  filteredContacts: filteredContacts.length,
  unreadContacts: contacts.filter((c) => (c.unreadCount ?? 0) > 0).length,
  unreadMessages: contacts.reduce((sum, c) => sum + (c.unreadCount ?? 0), 0),
  totalOrders: contacts.reduce((sum, c) => sum + c.orders.length, 0),
  totalSpent: contacts.reduce((sum, c) => sum + getContactTotals(c).totalSpent, 0),
});
