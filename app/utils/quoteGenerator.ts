import { nanoid } from 'nanoid';
import { Quote, QuoteStyle } from '../types/quote.types';

export const generateQuoteByStyle = async (style: QuoteStyle, description: string): Promise<string> => {
  try {
    const response = await fetch('/api/generate-quote', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ style, description }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to generate quote');
    }

    const data = await response.json();
    return data.quote;
  } catch (error) {
    console.error('Error calling quote API:', error);
    throw error;
  }
};

export const createQuote = (style: QuoteStyle, description: string, quoteText: string): Quote => {
  return {
    id: nanoid(),
    style,
    description,
    quote: quoteText,
    timestamp: new Date().toISOString(),
  };
};

export const formatTimestamp = (timestamp: string): string => {
  return new Date(timestamp).toLocaleString();
};
