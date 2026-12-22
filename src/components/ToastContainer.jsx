import React from 'react';
import { CheckCircle2, AlertCircle, Sparkles, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ACCENT_MAP = {
  cyan: 'border-cyan-400/50 text-cyan-400',
  emerald: 'border-emerald-400/50 text-emerald-400',
  pink: 'border-pink-400/50 text-pink-400',
  amber: 'border-amber-400/50 text-amber-400',
  purple: 'border-purple-400/50 text-purple-400',
  slate: 'border-slate-400/40 text-slate-400'
};

export default function ToastContainer() {
  const { theme, toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] sm:w-auto pointer-events-none">
      {toasts.map((toast) => {
        const accentCls = ACCENT_MAP[toast.accent] || ACCENT_MAP.cyan;
        const Icon =
          toast.accent === 'pink' || toast.accent === 'amber'
            ? AlertCircle
            : toast.accent === 'purple'
            ? Sparkles
            : CheckCircle2;

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto ${theme.panelSurface} ${accentCls} rounded-2xl px-4 py-3 flex items-center gap-3 shadow-2xl transition-all`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className={`text-xs font-medium flex-1 ${theme.textPrimary}`}>
              {toast.message}
            </span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className={`${theme.textMuted} hover:opacity-80 transition`}
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
