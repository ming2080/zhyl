import React from 'react';
import type { NewsSummary } from '../../data/healthNewsData';

interface HealthNewsSummaryStripProps {
  summary: NewsSummary;
}

// 健康资讯列表顶部的汇总条：数值全部由资讯数据层派生，新增 / 编辑 / 删除后随之联动
export const HealthNewsSummaryStrip: React.FC<HealthNewsSummaryStripProps> = ({ summary }) => {
  const items = [
    { label: '资讯总数', value: summary.total, accent: 'text-gray-800' },
    { label: '已发布', value: summary.publishedCount, accent: 'text-[#10b981]' },
    { label: '草稿', value: summary.draftCount, accent: 'text-amber-600' },
    { label: '已下架', value: summary.offlineCount, accent: 'text-gray-400' },
    { label: '累计点赞', value: summary.totalLikes, accent: 'text-gray-800' },
    { label: '累计评论', value: summary.totalComments, accent: 'text-gray-800' },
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
