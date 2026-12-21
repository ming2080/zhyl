import React from 'react';
import type { DiseaseCategorySummary, DiseaseSummary } from '../../data/diseaseData';

type DiseaseSummaryStripProps =
  | { variant: 'diseases'; summary: DiseaseSummary }
  | { variant: 'categories'; summary: DiseaseCategorySummary };

// 疾病管理汇总条：疾病页与分类页共用，数值全部由数据层派生，随增删改联动
export const DiseaseSummaryStrip: React.FC<DiseaseSummaryStripProps> = (props) => {
  const items =
    props.variant === 'diseases'
      ? [
          { label: '疾病总数', value: props.summary.total, accent: 'text-gray-800' },
          { label: '已发布', value: props.summary.publishedCount, accent: 'text-[#10b981]' },
          { label: '草稿', value: props.summary.draftCount, accent: 'text-amber-600' },
          { label: '覆盖分类', value: props.summary.categoryCount, accent: 'text-gray-800' },
          { label: '累计分享', value: props.summary.totalShares, accent: 'text-gray-800' },
          { label: '累计收藏', value: props.summary.totalCollects, accent: 'text-gray-800' },
        ]
      : [
          { label: '分类总数', value: props.summary.total, accent: 'text-gray-800' },
          { label: '已启用', value: props.summary.enabledCount, accent: 'text-[#10b981]' },
          { label: '已禁用', value: props.summary.disabledCount, accent: 'text-gray-400' },
          { label: '条目数合计', value: props.summary.totalDiseaseCount, accent: 'text-gray-800' },
          { label: '已关联疾病', value: props.summary.linkedDiseaseCount, accent: 'text-gray-800' },
        ];
  return (
    <div className={`grid grid-cols-2 gap-3 ${props.variant === 'diseases' ? 'sm:grid-cols-6' : 'sm:grid-cols-5'}`}>
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-white rounded-xl px-4 py-3 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
        >
          <div className="text-gray-500">{item.label}</div>
          <div className={`mt-1 text-lg font-semibold leading-none ${item.accent}`}>
            {item.value.toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
};
