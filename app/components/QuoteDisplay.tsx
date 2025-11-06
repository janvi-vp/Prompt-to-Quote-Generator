import React, { useCallback, useState } from 'react';
import { Quote } from '../types/quote.types';
import { Check, Copy } from 'lucide-react';

interface QuoteDisplayProps {
  quote: Quote;
}

export const QuoteDisplay = ({ quote }: QuoteDisplayProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(quote.quote);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }, [quote.quote]);

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6 mb-6">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <span className="px-3 py-1 rounded-md text-sm font-medium bg-indigo-50 text-indigo-700">
          {quote.style}
        </span>
        <button
          onClick={handleCopy}
          className="px-3 py-1 rounded-md text-sm font-medium border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          {copied ? (
            <span className="inline-flex items-center justify-center gap-1.5">
              <Check className="w-4 h-4"/>
              Copied
            </span>
          ) : (
            <span className="inline-flex items-center justify-center gap-1.5">
             <Copy className="w-4 h-4"/>
              Copy
            </span>
          )}
        </button>
      </div>
      <blockquote className="text-xl md:text-2xl leading-relaxed text-slate-900">
        &quot;{quote.quote}&quot;
      </blockquote>
    </div>
  );
};
