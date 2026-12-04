import React from 'react';
import type { TagSummary } from '../data/tagData';

interface TagSummaryStripProps {
  summary: TagSummary;
}

// 标签管理列表顶部的汇总条：数值全部由标签数据层派生，新增 / 编辑 / 启用停用 / 删除后随之联动
export const TagSummaryStrip: React.FC<TagSummaryStripProps> = ({ summary }) => {
  const items = [
    { label: '标签总数', value: summary.total, accent: 'text-gray-800' },
    { label: '启用中', value: summary.enabledCount, accent: 'text-[#10b981]' },
    { label: '已停用', value: summary.disabledCount, accent: 'text-gray-400' },
    { label: '自动标签', value: summary.autoCount, accent: 'text-gray-800' },
    { label: '手动标签', value: summary.manualCount, accent: 'text-gray-800' },
    { label: '覆盖用户', value: summary.coveredUsers, accent: 'text-[#10b981]' },
  ];
  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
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
