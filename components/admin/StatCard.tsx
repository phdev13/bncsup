import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => {
  return (
    <div className="bg-gray-900 p-6 rounded-lg flex items-center gap-6 border border-gray-700/50">
      <div className="bg-red-600/10 text-red-500 p-3 rounded-md">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-400 uppercase font-semibold tracking-wider">{title}</p>
        <p className="text-3xl font-black text-white">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;
