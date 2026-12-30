import React from 'react';
import type { ServiceRatioItem } from '../types';
import { getWorkbenchDonutSegments } from '../data/workbenchData';

interface WorkbenchDonutChartProps {
  // 各服务类型订单占比，环图弧长与图例均由此推导
  ratios: ServiceRatioItem[];
}

// 服务类型占比环图：分段弧长、偏移与颜色全部由数据层推导，组件只负责渲染
export const WorkbenchDonutChart: React.FC<WorkbenchDonutChartProps> = ({
  ratios,
}) => {
  const segments = getWorkbenchDonutSegments(ratios);
  return (
    <div className="flex items-center justify-around flex-1 py-3">
      <div className="relative w-36 h-36 shrink-0">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          {segments.map((segment) => (
            <circle
              key={segment.name}
              cx="50"
              cy="50"
              r="35"
              fill="transparent"
              stroke={segment.color}
              strokeWidth="30"
              strokeDasharray={segment.dashArray}
              strokeDashoffset={segment.dashOffset}
            />
          ))}
        </svg>
      </div>

      <div className="flex flex-col space-y-3 pl-2">
        {segments.map((segment) => (
          <div key={segment.name} className="flex items-center space-x-2 text-xs">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: segment.color }}
            ></span>
            <span className="text-gray-600">{segment.name}</span>
            <span className="font-semibold text-gray-800 ml-1">
              {segment.ratio}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
