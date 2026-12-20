import React from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Toast: React.FC = () => {
  const { toast, dismissToast } = useStore();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm bg-light-inverse-surface text-light-inverse-on-surface border border-light-outline px-4 py-3 rounded-sm shadow-lg flex items-center gap-3"
    >
      <p className="font-body text-body-md flex-1">{toast.message}</p>
      {toast.actionLabel && toast.onAction && (
        <button
          type="button"
          onClick={() => {
            toast.onAction?.();
            dismissToast();
          }}
          className="font-label text-label-sm uppercase tracking-wider text-blush-pink hover:underline whitespace-nowrap shrink-0"
        >
          {toast.actionLabel}
        </button>
      )}
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="text-light-inverse-on-surface/70 hover:text-light-inverse-on-surface shrink-0"
      >
        <X className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
      </button>
    </div>
  );
};
