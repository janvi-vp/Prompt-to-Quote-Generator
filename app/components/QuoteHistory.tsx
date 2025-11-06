import React, { useCallback, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Quote } from '../types/quote.types';
import { HistoryItem } from './HistoryItem';

interface QuoteHistoryProps {
  history: Quote[];
  onClearAll: () => void;
}

export const QuoteHistory = ({ history, onClearAll }: QuoteHistoryProps) => {
  const [showHistory, setShowHistory] = useState(false);
  const [showConfirmClear, setShowConfirmClear] = useState(false);

  const historyCount = history.length;

  const handleClearAll = useCallback(() => {
    if (showConfirmClear) {
      onClearAll();
      setShowConfirmClear(false);
    } else {
      setShowConfirmClear(true);
      setTimeout(() => setShowConfirmClear(false), 3000);
    }
  }, [showConfirmClear, onClearAll]);

  const toggleHistory = useCallback(() => {
    setShowHistory((prev) => !prev);
  }, []);

  if (historyCount === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-slate-900">
          History ({historyCount})
        </h2>
        <div className="flex gap-2">
          <button
            onClick={toggleHistory}
            className="px-3 py-1.5 rounded-md text-sm transition-colors border border-slate-300 text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            {showHistory ? 'Hide' : 'Show'}
          </button>
          <button
            onClick={handleClearAll}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-rose-400 ${
              showConfirmClear
                ? 'bg-rose-600 text-white hover:bg-rose-700'
                : 'border border-rose-300 text-rose-600 hover:bg-rose-50'
            }`}
          >
            <Trash2 className="w-4 h-4" />
            {showConfirmClear ? 'Confirm?' : 'Clear All'}
          </button>
        </div>
      </div>

      {showHistory && (
        <div 
          id="history-list" 
          className="space-y-3 max-h-[500px] overflow-y-auto"
        >
          {history.map((quote, index) => (
            <HistoryItem
              key={quote.id}
              quote={quote}
              index={index}
            />
          ))}
        </div>
      )}
    </div>
  );
};
