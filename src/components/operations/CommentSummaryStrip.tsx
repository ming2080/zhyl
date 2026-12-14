import React from 'react';
import type { CommentSummary } from '../../data/commentData';

interface CommentSummaryStripProps {
  summary: CommentSummary;
}

// 评论列表顶部的汇总条：数值全部由评论数据层派生，显隐切换 / 删除后随之联动
export const CommentSummaryStrip: React.FC<CommentSummaryStripProps> = ({ summary }) => {
  const items = [
    { label: '评论总数', value: summary.total, accent: 'text-gray-800' },
    { label: '显示中', value: summary.visibleCount, accent: 'text-[#10b981]' },
    { label: '已隐藏', value: summary.hiddenCount, accent: 'text-gray-400' },
    { label: '累计点赞', value: summary.totalLikes, accent: 'text-gray-800' },
    { label: '覆盖模块', value: summary.moduleCount, accent: 'text-gray-800' },
    { label: '评论人数', value: summary.commenterCount, accent: 'text-gray-800' },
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
