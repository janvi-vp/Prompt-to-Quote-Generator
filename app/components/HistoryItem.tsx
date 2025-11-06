import React from 'react';
import { Quote } from '../types/quote.types';
import { formatTimestamp } from '../utils/quoteGenerator';

interface HistoryItemProps {
  quote: Quote;
  index: number;
}

export const HistoryItem = ({ quote }: HistoryItemProps) => {

  return (
    <div className="border border-slate-200 rounded-md p-4">
      <div className="mb-3 pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2 mb-2">
          <span className="px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700">
            {quote.style}
          </span>
        </div>
        {quote.description && (
          <p className="text-sm text-slate-600">&quot;{quote.description}&quot;</p>
        )}
      </div>

      <div>
        <p className="text-sm md:text-base mb-2 text-slate-900">
          &quot;{quote.quote}&quot;
        </p>
      </div>

      <div className="mt-2 pt-2 border-t border-slate-100">
        <span className="text-xs text-slate-500">{formatTimestamp(quote.timestamp)}</span>
      </div>
    </div>
  );
};
