import { FinanceBill } from '../types';

// ==========================================
// 财务结算数据层（消费结算与长护险流水）
// 账单按支付时间严格降序：2026-09-18 16:20 至 2026-09-01
// 汇总口径（统计周期、补贴占比、结算渠道）均由本层数据推导，
// 页面不再写死周期文案、占比数字与渠道下拉选项。
// ==========================================

export const FINANCE_BILLS: FinanceBill[] = [
  {
    id: 'bil-0918-01',
    billNo: 'PAY-20260918-8921',
    title: '智能毫米波防跌倒雷达主机及安装入户服务费',
    elderlyName: '高素琴',
    payerName: '高强 (家属微信代付)',
    totalAmount: 499,
    insuranceCover: 300, // 智慧养老适老化改造补贴
    selfPaid: 199,
    payChannel: '社区助老补贴',
    payTime: '2026-09-18 16:20',
    status: '支付成功',
  },
  {
    id: 'bil-0918-02',
    billNo: 'PAY-20260918-8742',
    title: '9月中旬专业护工上门居家助浴理疗周期套餐(4次)',
    elderlyName: '钱宏业',
    payerName: '钱敏 (女儿)',
    totalAmount: 480,
    insuranceCover: 336, // 长期护理保险统筹支付70%
    selfPaid: 144,
    payChannel: '长护险基金',
    payTime: '2026-09-18 11:30',
    status: '已开票',
  },
  {
    id: 'bil-0917-01',
    billNo: 'PAY-20260917-7611',
    title: '轻度失能老人下肢肌力康复理疗及中医手法推拿',
    elderlyName: '周金凤',
    payerName: '周建 (侄子)',
    totalAmount: 180,
    insuranceCover: 120,
    selfPaid: 60,
    payChannel: '医保卡',
    payTime: '2026-09-17 15:40',
    status: '支付成功',
  },
  {
    id: 'bil-0916-01',
    billNo: 'PAY-20260916-6590',
    title: '长者慢病指标巡检与血糖血脂采血耗材费',
    elderlyName: '何国栋',
    payerName: '何磊 (儿子)',
    totalAmount: 98,
    insuranceCover: 98, // 公益全额
    selfPaid: 0,
    payChannel: '社区助老补贴',
    payTime: '2026-09-16 14:15',
    status: '支付成功',
  },
  {
    id: 'bil-0915-01',
    billNo: 'PAY-20260915-5432',
    title: '长者助行折叠电动轮椅月度租赁及安全检修服务',
    elderlyName: '孙建华',
    payerName: '孙晓华 (儿子)',
    totalAmount: 360,
    insuranceCover: 200,
    selfPaid: 160,
    payChannel: '微信支付',
    payTime: '2026-09-15 10:20',
    status: '支付成功',
  },
  {
    id: 'bil-0912-01',
    billNo: 'PAY-20260912-4210',
    title: '重度失能特护压疮清创护理包与无菌敷料耗材',
    elderlyName: '郑德福',
    payerName: '郑华 (儿子)',
    totalAmount: 220,
    insuranceCover: 160,
    selfPaid: 60,
    payChannel: '长护险基金',
    payTime: '2026-09-12 16:50',
    status: '支付成功',
  },
  {
    id: 'bil-0908-01',
    billNo: 'PAY-20260908-3199',
    title: '秋季降温慢病长者食疗营养膳食配餐周卡',
    elderlyName: '林翠华',
    payerName: '林翠华 (本人市民卡代扣)',
    totalAmount: 210,
    insuranceCover: 100,
    selfPaid: 110,
    payChannel: '微信支付',
    payTime: '2026-09-08 09:40',
    status: '支付成功',
  },
  {
    id: 'bil-0901-01',
    billNo: 'PAY-20260901-1002',
    title: '智慧养老健康云平台季度监护服务年费签约首期',
    elderlyName: '丁淑云',
    payerName: '丁伟 (儿子)',
    totalAmount: 600,
    insuranceCover: 400,
    selfPaid: 200,
    payChannel: '微信支付',
    payTime: '2026-09-01 08:50',
    status: '支付成功',
  },
];

// 汇总统计周期：与账单数据覆盖范围保持一致
export const FINANCE_SUMMARY_PERIOD = {
  monthLabel: '2026年9月',
  rangeLabel: '9月1日 至 9月18日',
  sortRangeLabel: '2026-09-18 至 2026-09-01',
} as const;

// 结算渠道下拉选项：按账单首次出现顺序去重
export function getFinancePayChannels(bills: FinanceBill[]): FinanceBill['payChannel'][] {
  const seen = new Set<FinanceBill['payChannel']>();
  const channels: FinanceBill['payChannel'][] = [];
  bills.forEach((b) => {
    if (!seen.has(b.payChannel)) {
      seen.add(b.payChannel);
      channels.push(b.payChannel);
    }
  });
  return channels;
}

// 政府普惠养老补助占比（%）：统筹基金 / 消费流水总额，保留一位小数
export function getFinanceSubsidyRatio(bills: FinanceBill[]): string {
  const total = bills.reduce((acc, b) => acc + b.totalAmount, 0);
  if (total <= 0) return '0.0';
  const covered = bills.reduce((acc, b) => acc + b.insuranceCover, 0);
  return ((covered / total) * 100).toFixed(1);
}
