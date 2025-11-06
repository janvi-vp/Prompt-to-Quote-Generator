import { QuoteStyle } from "../types/quote.types";

export const QUOTE_STYLES: QuoteStyle[] = ["Casual", "Funny", "Confident", "Cheerful", "Friendly"];

export const STORAGE_KEYS = {
  QUOTE_HISTORY: "quoteHistory",
} as const;

export const MAX_DESCRIPTION_LENGTH = 500;
export const MAX_HISTORY_DISPLAY = 50;
