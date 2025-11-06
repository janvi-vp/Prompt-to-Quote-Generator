export interface Quote {
  id: string;
  style: string;
  description: string;
  quote: string;
  timestamp: string;
}

export type QuoteStyle = "Casual" | "Funny" | "Confident" | "Cheerful" | "Friendly";

export interface QuoteGeneratorState {
  currentQuote: Quote | null;
  history: Quote[];
  isGenerating: boolean;
  error: string | null;
}
