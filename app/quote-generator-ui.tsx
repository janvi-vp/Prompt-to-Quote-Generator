"use client";

import React, { useState, useCallback, useMemo } from "react";
import { QuoteStyle } from "./types/quote.types";
import { useQuoteGenerator } from "./hooks/useQuoteGenerator";
import { ErrorAlert } from "./components/ErrorAlert";
import { QuoteForm } from "./components/QuoteForm";
import { SkeletonLoader } from "./components/SkeletonLoader";
import { QuoteDisplay } from "./components/QuoteDisplay";
import { QuoteHistory } from "./components/QuoteHistory";
import { EmptyState } from "./components/EmptyState";

const QuoteGenerator = () => {
  const [style, setStyle] = useState<QuoteStyle>("Confident");
  const [description, setDescription] = useState("");

  const {
    currentQuote,
    history,
    isGenerating,
    error,
    generateQuote,
    clearHistory,
    clearError,
  } = useQuoteGenerator();

  const handleGenerate = useCallback(async () => {
    if (description.trim()) {
      await generateQuote(style, description);
      setDescription("");
    }
  }, [style, description, generateQuote]);

  const handleClearForm = useCallback(() => {
    setDescription("");
    setStyle("Confident");
  }, []);

  const handleStyleChange = useCallback((newStyle: QuoteStyle) => {
    setStyle(newStyle);
  }, []);

  const handleDescriptionChange = useCallback((newDescription: string) => {
    setDescription(newDescription);
  }, []);

  const showEmptyState = useMemo(
    () => history.length === 0 && !currentQuote && !isGenerating,
    [history.length, currentQuote, isGenerating]
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3 tracking-tight">
            Prompt to Quote Generator
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Turn your ideas into inspiring words
          </p>
        </header>

        {error && <ErrorAlert message={error} onDismiss={clearError} />}

        <QuoteForm
          style={style}
          description={description}
          isGenerating={isGenerating}
          onStyleChange={handleStyleChange}
          onDescriptionChange={handleDescriptionChange}
          onGenerate={handleGenerate}
          onClear={handleClearForm}
        />

        {isGenerating && <SkeletonLoader />}

        {currentQuote && !isGenerating && <QuoteDisplay quote={currentQuote} />}

        <QuoteHistory
          history={history}
          onClearAll={clearHistory}
        />

        {showEmptyState && <EmptyState />}
      </div>
    </div>
  );
};

export default QuoteGenerator;
