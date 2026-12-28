import type {
  AppointmentCategory,
  AppointmentFilterState,
  AppointmentItem,
  AppointmentStatus,
  AppointmentSummary,
} from '../types';

// 预约看板服务人员选项：姓名、职称与头像由数据层统一维护，筛选与新建表单共用
export const APPOINTMENT_STAFF_OPTIONS: {
  name: string;
  title: string;
  avatar: string;
}[] = [
  {
    name: '王小倩',
    title: '高级家政护工',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80',
  },
  {
    name: '李建国',
    title: '康复理疗主管',
    avatar:
      'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80',
  },
  {
    name: '张玉婷',
    title: '主管护师',
    avatar:
      'https://images.unsplash.com/photo-1594824813576-2612a2082260?auto=format&fit=crop&w=120&q=80',
  },
  {
    name: '陈秀英',
    title: '资深养老护理员',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&q=80',
  },
  {
    name: '赵立峰',
    title: '适老助安技师',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
  },
];

// 服务类别与工单状态选项（顺序与页面下拉保持一致）
export const APPOINTMENT_CATEGORY_OPTIONS: AppointmentCategory[] = [
  '家政护理',
  '康复理疗',
  '上门体检',
];

export const APPOINTMENT_STATUS_OPTIONS: AppointmentStatus[] = [
  '待服务',
  '服务中',
  '已完成',
];

// 看板时间槽（整点起止，9:00 至 17:00）
export const APPOINTMENT_TIME_SLOTS: number[] = [9, 10, 11, 12, 13, 14, 15, 16];

// 工单状态流转：待服务 → 服务中 → 已完成 → 待服务
export const APPOINTMENT_NEXT_STATUS: Record<AppointmentStatus, AppointmentStatus> = {
  '待服务': '服务中',
  '服务中': '已完成',
  '已完成': '待服务',
};

// 状态卡片样式（顶边、状态色、徽章）由数据层统一维护，组件只查表
export const APPOINTMENT_STATUS_STYLES: Record<
  AppointmentStatus,
  { topBorder: string; statusColor: string; badgeBg: string }
> = {
  '已完成': {
    topBorder: 'border-t-[3px] border-[#fbbf24]',
    statusColor: 'text-[#f59e0b]',
    badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  '服务中': {
    topBorder: 'border-t-[3px] border-[#2dd4bf]',
    statusColor: 'text-[#10b981]',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  '待服务': {
    topBorder: 'border-t-[3px] border-[#f87171]',
    statusColor: 'text-[#f87171]',
    badgeBg: 'bg-rose-50 text-rose-600 border-rose-200',
  },
};

// 服务类别徽章样式
export const APPOINTMENT_CATEGORY_BADGE_STYLES: Record<AppointmentCategory, string> = {
  '康复理疗': 'bg-blue-50 text-blue-700 border-blue-200',
  '家政护理': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  '上门体检': 'bg-purple-50 text-purple-700 border-purple-200',
};

// 新建工单默认长者头像
export const APPOINTMENT_DEFAULT_USER_AVATAR =
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80';

// 按姓名取服务人员头像，未知人员回退到首位服务人员头像
export function getAppointmentStaffAvatar(staffName: string): string {
  const matched = APPOINTMENT_STAFF_OPTIONS.find((s) => s.name === staffName);
  return matched?.avatar ?? APPOINTMENT_STAFF_OPTIONS[0].avatar;
}

// 预约日期的实际边界，由工单数据推导（不再在页面写死日期范围）
export function getAppointmentDateBounds(
  list: AppointmentItem[],
): { min: string; max: string } | null {
  if (list.length === 0) return null;
  const dates = list.map((a) => a.date).sort();
  return { min: dates[0], max: dates[dates.length - 1] };
}

// 边界内的完整日期序列（升序），供日期选择器与新建表单下拉使用
export function getAppointmentDateRange(list: AppointmentItem[]): string[] {
  const bounds = getAppointmentDateBounds(list);
  if (!bounds) return [];
  const range: string[] = [];
  const cursor = new Date(`${bounds.min}T00:00:00`);
  const end = new Date(`${bounds.max}T00:00:00`);
  while (cursor <= end) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    range.push(`${y}-${m}-${d}`);
    cursor.setDate(cursor.getDate() + 1);
  }
  return range;
}

// 默认选中日期：数据中最新一天
export function getDefaultAppointmentDate(list: AppointmentItem[]): string {
  return getAppointmentDateBounds(list)?.max ?? '';
}

// 日期范围文案：如「2026-09-01 至 2026-09-18」
export function getAppointmentDateRangeLabel(list: AppointmentItem[]): string {
  const bounds = getAppointmentDateBounds(list);
  if (!bounds) return '';
  return `${bounds.min} 至 ${bounds.max}`;
}

// 排序提示文案：日期范围取数据实际边界（降序展示）
export function getAppointmentSortRangeLabel(list: AppointmentItem[]): string {
  const bounds = getAppointmentDateBounds(list);
  if (!bounds) return '按服务时间降序';
  return `按服务时间降序 (${bounds.max} 至 ${bounds.min})`;
}

// 短日期范围文案：同月如「9月1日-18日」，跨月则展开两端
export function getAppointmentShortRangeLabel(list: AppointmentItem[]): string {
  const bounds = getAppointmentDateBounds(list);
  if (!bounds) return '';
  const [, minMonth, minDay] = bounds.min.split('-').map(Number);
  const [, maxMonth, maxDay] = bounds.max.split('-').map(Number);
  if (minMonth === maxMonth) return `${minMonth}月${minDay}日-${maxDay}日`;
  return `${minMonth}月${minDay}日-${maxMonth}月${maxDay}日`;
}

// 长日期范围文案：如「2026年9月18日 至 2026年9月1日」（降序，与表格口径一致）
export function getAppointmentLongRangeLabel(list: AppointmentItem[]): string {
  const bounds = getAppointmentDateBounds(list);
  if (!bounds) return '';
  const format = (date: string) => {
    const [y, m, d] = date.split('-').map(Number);
    return `${y}年${m}月${d}日`;
  };
  return `${format(bounds.max)} 至 ${format(bounds.min)}`;
}

// 汇总条卡片定义：标题、取值键、数值后缀
export const APPOINTMENT_SUMMARY_CARDS: {
  key: keyof AppointmentSummary;
  label: string;
  suffix: string;
}[] = [
  { key: 'total', label: '排班工单', suffix: '单' },
  { key: 'pending', label: '待服务', suffix: '单' },
  { key: 'serving', label: '服务中', suffix: '单' },
  { key: 'completed', label: '已完成', suffix: '单' },
  { key: 'elderCount', label: '覆盖长者', suffix: '位' },
  { key: 'staffCount', label: '指派人员', suffix: '名' },
];

// 由工单列表实时汇总：筛选或流转状态后汇总条随之联动
export function getAppointmentSummary(list: AppointmentItem[]): AppointmentSummary {
  return {
    total: list.length,
    pending: list.filter((a) => a.status === '待服务').length,
    serving: list.filter((a) => a.status === '服务中').length,
    completed: list.filter((a) => a.status === '已完成').length,
    elderCount: new Set(list.map((a) => a.userName)).size,
    staffCount: new Set(list.map((a) => a.staffName)).size,
  };
}

// 当前筛选是否偏离默认口径（看板单日 / 表格全部日期且其余不限时视为未筛选）
export function isAppointmentFilterActive(
  filter: AppointmentFilterState,
  viewMode: 'kanban' | 'table',
  defaultDate: string,
): boolean {
  const dateActive =
    viewMode === 'kanban'
      ? filter.selectedDate !== defaultDate
      : filter.dateScope === 'specific' && filter.selectedDate !== defaultDate;
  return (
    dateActive ||
    filter.staff !== 'all' ||
    filter.category !== 'all' ||
    filter.status !== 'all' ||
    filter.query.trim() !== ''
  );
}

// 按日期范围/服务人员/类别/状态/关键字过滤，并按服务时间降序排列
export function filterAppointments(
  list: AppointmentItem[],
  filter: AppointmentFilterState,
  viewMode: 'kanban' | 'table',
): AppointmentItem[] {
  const q = filter.query.trim().toLowerCase();
  return list
    .filter((apt) => {
      // 看板视图只看选中日期；表格视图取决于日期范围口径
      if (viewMode === 'kanban') {
        if (apt.date !== filter.selectedDate) return false;
      } else if (filter.dateScope === 'specific' && apt.date !== filter.selectedDate) {
        return false;
      }
      if (filter.staff !== 'all' && apt.staffName !== filter.staff) return false;
      if (filter.category !== 'all' && apt.category !== filter.category) return false;
      if (filter.status !== 'all' && apt.status !== filter.status) return false;
      if (
        q &&
        !apt.title.toLowerCase().includes(q) &&
        !apt.userName.toLowerCase().includes(q) &&
        !(apt.orderNo && apt.orderNo.toLowerCase().includes(q)) &&
        !(apt.address && apt.address.toLowerCase().includes(q)) &&
        !apt.staffName.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      const timeA = new Date(
        `${a.date}T${String(a.startHour).padStart(2, '0')}:00:00`,
      ).getTime();
      const timeB = new Date(
        `${b.date}T${String(b.startHour).padStart(2, '0')}:00:00`,
      ).getTime();
      return timeB - timeA;
    });
}

// 工单按服务时间降序排列（新建工单插入后保持同一口径）
export function sortAppointmentsDesc(list: AppointmentItem[]): AppointmentItem[] {
  return [...list].sort((a, b) => {
    const timeA = new Date(
      `${a.date}T${String(a.startHour).padStart(2, '0')}:00:00`,
    ).getTime();
    const timeB = new Date(
      `${b.date}T${String(b.startHour).padStart(2, '0')}:00:00`,
    ).getTime();
    return timeB - timeA;
  });
}
