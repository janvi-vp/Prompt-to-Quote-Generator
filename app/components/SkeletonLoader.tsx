import React from 'react';

export const SkeletonLoader = () => {
  return (
    <div 
      className="bg-white rounded-lg border border-slate-200 p-6 mb-6 animate-pulse"
      role="status"
      aria-label="Loading quote..."
    >
      <div className="flex justify-between items-center gap-3 mb-4">
        <div className="h-6 w-20 bg-slate-200 rounded"></div>
        <div className="h-6 w-16 bg-slate-200 rounded"></div>
      </div>
      <div className="space-y-2">
        <div className="h-6 w-full bg-slate-200 rounded"></div>
        <div className="h-6 w-4/5 bg-slate-200 rounded"></div>
      </div>
      <span className="sr-only">Generating your quote...</span>
    </div>
  );
};
