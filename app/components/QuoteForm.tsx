import React, { useCallback, useMemo } from 'react';
import { QuoteStyle } from '../types/quote.types';
import { QUOTE_STYLES, MAX_DESCRIPTION_LENGTH } from '../constants/quotes';

interface QuoteFormProps {
  style: QuoteStyle;
  description: string;
  isGenerating: boolean;
  onStyleChange: (style: QuoteStyle) => void;
  onDescriptionChange: (description: string) => void;
  onGenerate: () => void;
  onClear: () => void;
}

export const QuoteForm = ({
  style,
  description,
  isGenerating,
  onStyleChange,
  onDescriptionChange,
  onGenerate,
  onClear,
}: QuoteFormProps) => {
  const canGenerate = useMemo(() => 
    !isGenerating && description.trim().length > 0,
    [isGenerating, description]
  );

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && canGenerate) {
      e.preventDefault();
      onGenerate();
    }
  }, [canGenerate, onGenerate]);

  const handleDescriptionChange = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (value.length <= MAX_DESCRIPTION_LENGTH) {
      onDescriptionChange(value);
    }
  }, [onDescriptionChange]);

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6 mb-6">
      <div className="space-y-5">
        <div>
          <label 
            htmlFor="style-selection" 
            className="block text-sm font-medium mb-2 text-slate-700"
          >
            Style
          </label>
          <div className="flex flex-wrap gap-2">
            {QUOTE_STYLES.map((s) => (
              <button
                key={s}
                onClick={() => onStyleChange(s)}
                disabled={isGenerating}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                  style === s
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:opacity-50'
                }`}
                aria-pressed={style === s}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="description" className="block text-sm font-medium text-slate-700">
              Description
            </label>
          </div>
          <textarea
            id="description"
            value={description}
            onChange={handleDescriptionChange}
            onKeyDown={handleKeyDown}
            placeholder="Enter a topic or idea for your quote..."
            rows={3}
            disabled={isGenerating}
            className="w-full px-3 py-2 rounded-md border border-slate-300 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent resize-none text-slate-900 placeholder-slate-400 disabled:opacity-50 disabled:cursor-not-allowed"
          />
          <p id="description-hint" className="text-xs text-slate-500 mt-1">
            Tip: Press Ctrl+Enter / Ctrl+Return to generate
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onGenerate}
            disabled={!canGenerate}
            className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-md font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            {isGenerating ? 'Generating...' : 'Generate Quote'}
          </button>
          <button
            onClick={onClear}
            disabled={isGenerating}
            className="px-4 py-2 rounded-md font-medium transition-colors border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};
