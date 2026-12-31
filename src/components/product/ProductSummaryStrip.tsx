import React from 'react';
import { ProductSummary } from '../../types';

interface ProductSummaryStripProps {
  summary: ProductSummary;
  selectedCount: number;
}

// 商品汇总条：数值全部由当前筛选结果推导，随筛选与勾选联动
export const ProductSummaryStrip: React.FC<ProductSummaryStripProps> = ({ summary, selectedCount }) => {
  const items = [
    { label: '筛选结果', value: `${summary.total} 件` },
    { label: '已上架', value: `${summary.onShelf} 件` },
    { label: '已下架', value: `${summary.offShelf} 件` },
    { label: '累计销量', value: `${summary.totalSales}` },
    { label: '平均价格', value: `¥${summary.averagePrice.toFixed(2)}` },
    { label: '覆盖分类', value: `${summary.categoryCount} 类` },
    { label: '已勾选', value: `${selectedCount} 件` },
  ];
  return (
    <div className="bg-white rounded-xl px-6 py-4 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-wrap gap-x-8 gap-y-2">
      {items.map((item) => (
        <div key={item.label} className="flex items-center space-x-2">
          <span className="text-gray-500">{item.label}</span>
          <span className="font-semibold text-gray-800">{item.value}</span>
        </div>
      ))}
    </div>
  );
};
