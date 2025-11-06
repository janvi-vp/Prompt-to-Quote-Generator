import { useState, useCallback, useMemo } from 'react';
import { Quote, QuoteStyle } from '../types/quote.types';
import { generateQuoteByStyle, createQuote } from '../utils/quoteGenerator';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../constants/quotes';

export function useQuoteGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [error, setError] = useState<string | null>(null);

  const {
    storedValue: history,
    setValue: setHistory,
    removeValue: clearStoredHistory,
    error: storageError,
  } = useLocalStorage<Quote[]>(STORAGE_KEYS.QUOTE_HISTORY, []);

  const combinedError = useMemo(() => error || storageError, [error, storageError]);

  const generateQuote = useCallback(
    async (style: QuoteStyle, description: string) => {
      if (!description.trim()) {
        setError('Please enter a description');
        return;
      }

      setIsGenerating(true);
      setError(null);

      try {
        const quoteText = await generateQuoteByStyle(style, description);
        const newQuote = createQuote(style, description, quoteText);

        setCurrentQuote(newQuote);
        setHistory((prev) => [newQuote, ...prev]);
        setIsGenerating(false);
        
        return newQuote;
      } catch (err) {
        console.error('Error generating quote:', err);
        const errorMessage = err instanceof Error ? err.message : 'Failed to generate quote. Please try again.';
        setError(errorMessage);
        setIsGenerating(false);
        throw err;
      }
    },
    [setHistory]
  );

  const clearHistory = useCallback(() => {
    try {
      clearStoredHistory();
      setCurrentQuote(null);
      setError(null);
    } catch (err) {
      console.error('Error clearing history:', err);
      setError('Failed to clear history. Please try again.');
    }
  }, [clearStoredHistory]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    currentQuote,
    history,
    isGenerating,
    error: combinedError,
    generateQuote,
    clearHistory,
    clearError,
  };
}
