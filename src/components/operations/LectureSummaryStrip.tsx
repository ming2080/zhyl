import React from 'react';
import type { LectureTagSummary, LectureVideoSummary } from '../../data/lectureData';

interface SummaryItem {
  label: string;
  value: number;
  accent: string;
}

// 健康讲堂汇总条：数值全部由讲堂数据层派生，增删改 / 状态切换后随之联动
const SummaryGrid: React.FC<{ items: SummaryItem[] }> = ({ items }) => (
  <div className={`grid grid-cols-2 sm:grid-cols-3 ${items.length > 4 ? 'lg:grid-cols-6' : 'lg:grid-cols-4'} gap-3`}>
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

export const LectureVideoSummaryStrip: React.FC<{ summary: LectureVideoSummary }> = ({ summary }) => (
  <SummaryGrid
    items={[
      { label: '视频总数', value: summary.total, accent: 'text-gray-800' },
      { label: '已发布', value: summary.publishedCount, accent: 'text-[#10b981]' },
      { label: '草稿', value: summary.draftCount, accent: 'text-gray-400' },
      { label: '累计点赞', value: summary.totalLikes, accent: 'text-gray-800' },
      { label: '累计收藏', value: summary.totalCollects, accent: 'text-gray-800' },
      { label: '覆盖标签', value: summary.tagCount, accent: 'text-gray-800' },
    ]}
  />
);

export const LectureTagSummaryStrip: React.FC<{ summary: LectureTagSummary }> = ({ summary }) => (
  <SummaryGrid
    items={[
      { label: '标签总数', value: summary.total, accent: 'text-gray-800' },
      { label: '启用中', value: summary.enabledCount, accent: 'text-[#10b981]' },
      { label: '已禁用', value: summary.disabledCount, accent: 'text-gray-400' },
      { label: '关联视频总数', value: summary.totalVideoCount, accent: 'text-gray-800' },
    ]}
  />
);
