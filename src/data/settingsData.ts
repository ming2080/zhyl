import {
  SettingsStaffItem,
  SettingsRoleItem,
  SettingsDrugUnitItem,
  SettingsOpLogItem,
} from '../types';

// ==========================================
// 系统设置数据层（员工 / 角色 / 药品单位 / 操作日志）
// 四组列表原写死在 SystemSettings.tsx 内联常量中，现抽离到本层；
// 各子页顶部的汇总条均由本层数据推导，增删改与状态切换后实时联动，
// 页面不再写死汇总数字。
// 员工按更新时间严格降序：2026-09-19 至 2026-09-03；
// 操作日志按时间严格降序：2026-09-19 至 2026-09-05。
// ==========================================

export const deriveStaffSummary = (list: SettingsStaffItem[]) => ({
  total: list.length,
  enabled: list.filter((s) => s.status).length,
  roleKinds: new Set(list.map((s) => s.role)).size,
});

export const deriveRoleSummary = (list: SettingsRoleItem[]) => ({
  total: list.length,
  coveredStaff: list.reduce((sum, r) => sum + r.staffCount, 0),
});

export const deriveDrugUnitSummary = (list: SettingsDrugUnitItem[]) => ({
  total: list.length,
  relatedTotal: list.reduce((sum, d) => sum + d.relatedCount, 0),
});

export const deriveOpLogSummary = (list: SettingsOpLogItem[]) => ({
  total: list.length,
});

export const INITIAL_STAFF_LIST: SettingsStaffItem[] = [
  {
    id: 's-01',
    staffNo: '2001009001',
    name: '李明明',
    role: '管理员',
    phone: '17655558888',
    remark: '系统高级超级管理员，负责全局调度与设置',
    updatedBy: '李明明',
    updatedTime: '2026-09-19 17:45:10',
    status: true,
  },
  {
    id: 's-02',
    staffNo: '2001009002',
    name: '张华',
    role: '派单员',
    phone: '13811223344',
    remark: '负责雨花台区及周边居家护理工单派发',
    updatedBy: '李明明',
    updatedTime: '2026-09-19 14:20:05',
    status: true,
  },
  {
    id: 's-03',
    staffNo: '2001009003',
    name: '王小倩',
    role: '护工主管',
    phone: '15966778899',
    remark: '负责护理人员每日体温与体征巡检督导',
    updatedBy: '王小倩',
    updatedTime: '2026-09-18 16:15:30',
    status: true,
  },
  {
    id: 's-04',
    staffNo: '2001009004',
    name: '刘建国',
    role: '财务员',
    phone: '18033445566',
    remark: '负责长者护理月度对账与医保结算审核',
    updatedBy: '李明明',
    updatedTime: '2026-09-17 11:10:45',
    status: true,
  },
  {
    id: 's-05',
    staffNo: '2001009005',
    name: '陈芳',
    role: '客服专员',
    phone: '13677889900',
    remark: '负责24小时应急呼叫热线解答与投诉处理',
    updatedBy: '王小倩',
    updatedTime: '2026-09-15 09:40:22',
    status: true,
  },
  {
    id: 's-06',
    staffNo: '2001009006',
    name: '赵雷',
    role: '维保工程师',
    phone: '17722334455',
    remark: '负责毫米波雷达及视频跌倒告警硬件调优',
    updatedBy: '李明明',
    updatedTime: '2026-09-12 15:30:00',
    status: true,
  },
  {
    id: 's-07',
    staffNo: '2001009007',
    name: '孙莉',
    role: '膳食主管',
    phone: '18944556677',
    remark: '负责养老中心糖尿病及高血压定制食谱审核',
    updatedBy: '张华',
    updatedTime: '2026-09-08 10:15:18',
    status: true,
  },
  {
    id: 's-08',
    staffNo: '2001009008',
    name: '周强',
    role: '运营主管',
    phone: '15088991122',
    remark: '负责老年大学义诊活动筹备与推广',
    updatedBy: '李明明',
    updatedTime: '2026-09-03 13:25:00',
    status: true,
  },
];

export const INITIAL_ROLE_LIST: SettingsRoleItem[] = [
  {
    id: 'r-01',
    roleName: '管理员',
    staffCount: 12,
    remark: '具备智慧养老管理平台全部配置与数据查看权限',
    updatedBy: '李明明',
    updatedTime: '2026-09-19 18:10:00',
    status: true,
  },
  {
    id: 'r-02',
    roleName: '派单员',
    staffCount: 80,
    remark: '负责助餐、助洁、上门理疗工单调度与派发',
    updatedBy: '李明明',
    updatedTime: '2026-09-19 15:30:22',
    status: true,
  },
  {
    id: 'r-03',
    roleName: '护工主管',
    staffCount: 24,
    remark: '负责护理人员质检抽查及紧急告警处置响应',
    updatedBy: '王小倩',
    updatedTime: '2026-09-18 10:45:15',
    status: true,
  },
  {
    id: 'r-04',
    roleName: '财务主管',
    staffCount: 6,
    remark: '负责服务款项核对、机构提现及明细统计导出',
    updatedBy: '刘建国',
    updatedTime: '2026-09-16 16:20:00',
    status: true,
  },
  {
    id: 'r-05',
    roleName: '客服专员',
    staffCount: 15,
    remark: '负责长者咨询接待、服务满意度回访及退款初审',
    updatedBy: '李明明',
    updatedTime: '2026-09-14 11:05:40',
    status: true,
  },
  {
    id: 'r-06',
    roleName: '维保工程师',
    staffCount: 8,
    remark: '负责摄像头接入、智能床垫及安防感应设备维护',
    updatedBy: '赵雷',
    updatedTime: '2026-09-11 09:15:30',
    status: true,
  },
  {
    id: 'r-07',
    roleName: '运营专员',
    staffCount: 18,
    remark: '负责活动信息发布、优惠卷规则及积分商城上架',
    updatedBy: '周强',
    updatedTime: '2026-09-06 14:00:10',
    status: true,
  },
];

export const INITIAL_DRUG_UNITS: SettingsDrugUnitItem[] = [
  { id: 'u-08', seq: 8, unitName: '片', relatedCount: 120, updatedBy: '李明明', updatedTime: '2026-09-19 16:50:00', status: true },
  { id: 'u-07', seq: 7, unitName: '颗', relatedCount: 98, updatedBy: '李明明', updatedTime: '2026-09-18 14:30:12', status: true },
  { id: 'u-06', seq: 6, unitName: '瓶', relatedCount: 85, updatedBy: '李明明', updatedTime: '2026-09-17 10:15:00', status: true },
  { id: 'u-05', seq: 5, unitName: '包', relatedCount: 76, updatedBy: '李明明', updatedTime: '2026-09-16 16:00:25', status: true },
  { id: 'u-04', seq: 4, unitName: '盒', relatedCount: 150, updatedBy: '李明明', updatedTime: '2026-09-14 11:20:10', status: true },
  { id: 'u-03', seq: 3, unitName: '粒', relatedCount: 64, updatedBy: '李明明', updatedTime: '2026-09-12 09:45:00', status: true },
  { id: 'u-02', seq: 2, unitName: '支', relatedCount: 42, updatedBy: '李明明', updatedTime: '2026-09-08 15:10:30', status: true },
  { id: 'u-01', seq: 1, unitName: '枚', relatedCount: 30, updatedBy: '李明明', updatedTime: '2026-09-02 13:00:00', status: true },
];

export const INITIAL_OP_LOGS: SettingsOpLogItem[] = [
  {
    id: 'log-01',
    time: '2026-09-19 18:40:22',
    operator: '王小倩',
    staffNo: '2024340089',
    ip: '172.19.30.2',
    module: '用户/全部用户',
    detail: '新增员工信息 [员工姓名: 李明明, 编号: 4001009001]',
  },
  {
    id: 'log-02',
    time: '2026-09-19 16:12:05',
    operator: '李明明',
    staffNo: '2024340090',
    ip: '172.19.30.5',
    module: '订单/售后管理',
    detail: '审核同意售后退款申请 [售后单号: TK20260919001, 退款金额: ¥180.00]',
  },
  {
    id: 'log-03',
    time: '2026-09-19 10:25:30',
    operator: '张华',
    staffNo: '2024340091',
    ip: '172.19.30.12',
    module: '系统/角色管理',
    detail: '修改 [派单员] 角色权限，新增关怀服务工单改派权限',
  },
  {
    id: 'log-04',
    time: '2026-09-18 15:30:10',
    operator: '刘建国',
    staffNo: '2024340092',
    ip: '172.19.30.8',
    module: '系统/药品单位',
    detail: '新增药品计价包装单位 [单位名称: 贴, 排序序号: 9]',
  },
  {
    id: 'log-05',
    time: '2026-09-18 09:15:00',
    operator: '陈芳',
    staffNo: '2024340093',
    ip: '172.19.30.16',
    module: '关怀/服务工单',
    detail: '指派上门护理工单 #WO2026091802 至服务护理人员李强',
  },
  {
    id: 'log-06',
    time: '2026-09-17 14:05:40',
    operator: '赵雷',
    staffNo: '2024340094',
    ip: '172.19.30.22',
    module: '系统/协议管理',
    detail: '更新 [用户端隐私政策] 中智慧健康监测传感器数据采集条款',
  },
  {
    id: 'log-07',
    time: '2026-09-16 11:20:15',
    operator: '孙莉',
    staffNo: '2024340095',
    ip: '172.19.30.31',
    module: '系统/员工管理',
    detail: '重置员工 [张华 - 2001009002] 登录初始密码',
  },
  {
    id: 'log-08',
    time: '2026-09-15 16:00:00',
    operator: '周强',
    staffNo: '2024340096',
    ip: '172.19.30.10',
    module: '数据/交易分析',
    detail: '导出2026年8月智慧养老服务平台综合交易与退款对账月报',
  },
  {
    id: 'log-09',
    time: '2026-09-12 10:40:22',
    operator: '王小倩',
    staffNo: '2024340089',
    ip: '172.19.30.2',
    module: '用户/标签管理',
    detail: '创建长者健康分类标签 [失能特护, 高血压高危人群]',
  },
  {
    id: 'log-10',
    time: '2026-09-05 08:50:10',
    operator: '李明明',
    staffNo: '2024340090',
    ip: '172.19.30.5',
    module: '系统/个人资料',
    detail: '更新个人主账号绑定手机号码为 [17615904456]',
  },
];
