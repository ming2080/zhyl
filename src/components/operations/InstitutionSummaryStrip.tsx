import React from 'react';
import type { InstitutionSummary, InstitutionTagSummary } from '../../data/institutionData';

type InstitutionSummaryStripProps =
  | { variant: 'institutions'; summary: InstitutionSummary }
  | { variant: 'tags'; summary: InstitutionTagSummary };

// 机构管理汇总条：机构页与标签页共用，数值全部由数据层派生，随增删改联动
export const InstitutionSummaryStrip: React.FC<InstitutionSummaryStripProps> = (props) => {
  const items =
    props.variant === 'institutions'
      ? [
          { label: '机构总数', value: props.summary.total, accent: 'text-gray-800' },
          { label: '已发布', value: props.summary.publishedCount, accent: 'text-[#10b981]' },
          { label: '草稿', value: props.summary.draftCount, accent: 'text-amber-600' },
          { label: '覆盖特色标签', value: props.summary.featureTagCount, accent: 'text-gray-800' },
          { label: '累计分享', value: props.summary.totalShares, accent: 'text-gray-800' },
          { label: '累计收藏', value: props.summary.totalCollects, accent: 'text-gray-800' },
        ]
      : [
          { label: '标签总数', value: props.summary.total, accent: 'text-gray-800' },
          { label: '已启用', value: props.summary.enabledCount, accent: 'text-[#10b981]' },
          { label: '已禁用', value: props.summary.disabledCount, accent: 'text-gray-400' },
          { label: '关联机构数合计', value: props.summary.totalInstitutionCount, accent: 'text-gray-800' },
          { label: '本页实际关联', value: props.summary.linkedInstitutionCount, accent: 'text-[#10b981]' },
        ];
  return (
    <div className={`grid grid-cols-2 gap-3 ${props.variant === 'institutions' ? 'sm:grid-cols-6' : 'sm:grid-cols-5'}`}>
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
