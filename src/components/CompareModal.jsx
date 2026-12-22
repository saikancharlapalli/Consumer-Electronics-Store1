import React from 'react';
import { Scale, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CompareModal() {
  const {
    theme,
    compareOpen,
    setCompareOpen,
    comparedProducts,
    handleToggleCompare,
    handleAddToCart
  } = useStore();

  if (!compareOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        onClick={() => setCompareOpen(false)}
        className="absolute inset-0 bg-black/65 backdrop-blur-md"
      />
      <div
        className={`relative z-10 w-full max-w-5xl ${theme.panelSurface} rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto`}
      >
        <div
          className={`flex items-center justify-between pb-5 border-b ${
            theme.isDark ? 'border-white/10' : 'border-slate-900/10'
          }`}
        >
          <div className="flex items-center gap-3">
            <Scale className={`w-6 h-6 ${theme.accentText}`} />
            <div>
              <h3
                className={`font-display text-xl font-bold ${theme.textPrimary}`}
              >
                Compare Products
              </h3>
              <p className={`text-xs ${theme.textMuted}`}>
                Compare up to 3 products side-by-side
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCompareOpen(false)}
            className={`p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {comparedProducts.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <p className={`${theme.textSecondary} text-sm`}>
              No products selected for comparison yet. Click the scale icon on
              any product card to add it here.
            </p>
            <button
              type="button"
              onClick={() => setCompareOpen(false)}
              className={`px-5 py-2.5 rounded-xl ${theme.accentBg} text-xs font-bold`}
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {comparedProducts.map((item, itemIdx) => (
              <div
                key={item.id || item.sku || `cmp-${itemIdx}`}
                className={`${theme.subSurface} rounded-2xl p-5 flex flex-col justify-between space-y-4`}
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span
                      className={`text-[11px] font-mono font-bold ${theme.accentText} uppercase`}
                    >
                      {item.categoryLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleCompare(item)}
                      className="text-xs text-pink-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-40 object-cover rounded-xl mb-3"
                  />
                  <h4
                    className={`font-display text-lg font-bold ${theme.textPrimary}`}
                  >
                    {item.name}
                  </h4>
                  <div
                    className={`font-display text-xl font-bold ${theme.accentText} mt-1`}
                  >
                    ${Number(item.price).toLocaleString()}
                  </div>

                  <div
                    className={`mt-4 space-y-2 border-t ${
                      theme.isDark ? 'border-white/10' : 'border-slate-900/10'
                    } pt-3`}
                  >
                    <div className="flex justify-between text-xs">
                      <span className={theme.textMuted}>Rating</span>
                      <span className="text-amber-500 font-bold">
                        {item.rating} / 5
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className={theme.textMuted}>Availability</span>
                      <span className="text-emerald-500 font-mono font-bold">
                        {item.stock} units
                      </span>
                    </div>
                    {(item.specs || []).map((sp, i) => (
                      <div key={i} className="flex justify-between text-xs gap-2">
                        <span className={theme.textMuted}>{sp.label}</span>
                        <span
                          className={`${theme.textPrimary} font-semibold text-right`}
                        >
                          {sp.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    handleAddToCart(item);
                    setCompareOpen(false);
                  }}
                  className={`w-full py-2.5 rounded-xl ${theme.accentBg} font-bold text-xs transition`}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
