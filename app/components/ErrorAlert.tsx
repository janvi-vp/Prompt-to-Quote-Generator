import { X } from 'lucide-react';
import React from 'react';

interface ErrorAlertProps {
  message: string;
  onDismiss: () => void;
}

export const ErrorAlert = ({ message, onDismiss }: ErrorAlertProps) => {
  return (
    <div
      className="bg-rose-50 border border-rose-200 text-rose-700 rounded-md p-4 mb-6 flex items-start gap-3"
    >
      <div className="flex-1">
        <p className="text-sm">{message}</p>
      </div>
      <button
        onClick={onDismiss}
        className="text-rose-700 hover:text-rose-900 transition-colors"
      >
        <X />
      </button>
    </div>
  );
};
