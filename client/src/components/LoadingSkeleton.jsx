import React from 'react';

const SkeletonCard = () => (
  <div className="rounded-xl shadow-card animate-pulse">
    <div className="w-full h-64 bg-gray-300 dark:bg-gray-700 rounded-xl"></div>
  </div>
);

const LoadingSkeleton = ({ count = 8 }) => (
  <div className="grid lg:grid-cols-4 sm:grid-cols-3 xs:grid-cols-2 grid-cols-1 gap-3">
    {Array(count).fill(0).map((_, index) => (
      <SkeletonCard key={index} />
    ))}
  </div>
);

export default LoadingSkeleton;
