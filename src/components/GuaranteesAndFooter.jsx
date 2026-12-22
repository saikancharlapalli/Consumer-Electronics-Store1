import React from 'react';
import { ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function GuaranteesAndFooter() {
  const { theme, isAdmin, openAdminStudio, setOrdersOpen, setCompareOpen } =
    useStore();

  return (
    <>
      <section
        className={`relative z-10 py-14 border-t ${
          theme.isDark ? 'border-white/10' : 'border-slate-900/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`${theme.cardSurface} p-7 rounded-3xl`}>
              <div
                className={`w-12 h-12 rounded-2xl ${theme.accentSoft} flex items-center justify-center mb-5`}
              >
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3
                className={`font-display text-lg font-bold ${theme.textPrimary}`}
              >
                2-Year Standard Warranty
              </h3>
              <p
                className={`${theme.textSecondary} text-sm mt-2 leading-relaxed`}
              >
                Hardware replacement and defect coverage included on every
                product sold by Krishna ElectroHub.
              </p>
            </div>

            <div className={`${theme.cardSurface} p-7 rounded-3xl`}>
              <div
                className={`w-12 h-12 rounded-2xl ${theme.accentSoft} flex items-center justify-center mb-5`}
              >
                <Truck className="w-6 h-6" />
              </div>
              <h3
                className={`font-display text-lg font-bold ${theme.textPrimary}`}
              >
                Same-Day Shipping
              </h3>
              <p
                className={`${theme.textSecondary} text-sm mt-2 leading-relaxed`}
              >
                Orders placed before 4:00 PM ship the same business day with
                insured express courier tracking.
              </p>
            </div>

            <div className={`${theme.cardSurface} p-7 rounded-3xl`}>
              <div
                className={`w-12 h-12 rounded-2xl ${theme.accentSoft} flex items-center justify-center mb-5`}
              >
                <RefreshCw className="w-6 h-6" />
              </div>
              <h3
                className={`font-display text-lg font-bold ${theme.textPrimary}`}
              >
                30-Day Easy Returns
              </h3>
              <p
                className={`${theme.textSecondary} text-sm mt-2 leading-relaxed`}
              >
                Try any product for 30 days and return it in original condition
                for a full refund.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer
        className={`relative z-10 border-t ${
          theme.isDark ? 'border-white/10' : 'border-slate-900/10'
        } py-12`}
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${theme.textMuted}`}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <img
              src="/images/krishna-logo.png"
              alt="Krishna ElectroHub Logo"
              className="w-6 h-6 rounded-lg object-contain shrink-0"
            />
            <span
              className={`font-display font-bold ${theme.textPrimary} tracking-wider`}
            >
              KRISHNA ELECTROHUB
            </span>
            <span>• Consumer Electronics Store</span>
            <span>• Powering Your Digital Lifestyle</span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={openAdminStudio}
              className="hover:underline"
            >
              {isAdmin ? 'Inventory Manager' : 'Admin Login'}
            </button>
            <button
              type="button"
              onClick={() => setOrdersOpen(true)}
              className="hover:underline"
            >
              Orders
            </button>
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="hover:underline"
            >
              Compare
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
