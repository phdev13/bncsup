import React from 'react';

interface ChartData {
  label: string;
  value: number;
}

interface BarChartProps {
  data: ChartData[];
}

const BarChart: React.FC<BarChartProps> = ({ data }) => {
  const maxValue = Math.max(...data.map(item => item.value), 0);

  return (
    <div className="w-full h-full flex items-end justify-around gap-2 p-4 bg-gray-800 rounded-md">
      {data.map((item, index) => (
        <div key={index} className="flex-1 flex flex-col items-center justify-end h-full group">
          <div
            className="w-full bg-red-600 hover:bg-red-500 transition-all duration-300 rounded-t-sm"
            style={{ height: `${(item.value / maxValue) * 100}%` }}
          >
             <div className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-center font-bold text-xs p-1 bg-black/50 rounded-t-sm">
                {item.value}
             </div>
          </div>
          <div className="mt-2 text-xs text-center text-gray-400 font-semibold transform -rotate-45 h-10">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default BarChart;