import React from 'react';

const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden animate-pulse-fast">
      <div className="w-full h-64 bg-gray-700"></div>
      <div className="p-6">
        <div className="h-6 w-3/4 bg-gray-700 rounded mb-3"></div>
        <div className="h-4 w-full bg-gray-700 rounded mb-1"></div>
        <div className="h-4 w-5/6 bg-gray-700 rounded mb-6"></div>
        <div className="flex justify-between items-center">
          <div className="h-8 w-1/3 bg-gray-700 rounded"></div>
          <div className="h-12 w-2/5 bg-gray-700 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
