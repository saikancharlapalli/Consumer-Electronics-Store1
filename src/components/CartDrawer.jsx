import React from 'react';
import {
  ShoppingBag,
  X,
  Trash2,
  Minus,
  Plus,
  Lock
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CartDrawer() {
  const {
    theme,
    cartOpen,
    setCartOpen,
    cart,
    cartTotals,
    handleRemoveCartItem,
    handleUpdateCartQty,
    promoInput,
    setPromoInput,
    handleApplyPromo,
    setCheckoutOpen
  } = useStore();

  if (!cartOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        onClick={() => setCartOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <div
        className={`absolute right-0 top-0 bottom-0 w-full max-w-md ${theme.drawerSurface} shadow-2xl flex flex-col justify-between`}
      >
        <div
          className={`p-6 border-b ${
            theme.isDark ? 'border-white/10' : 'border-slate-900/10'
          } flex items-center justify-between`}
        >
          <div className="flex items-center gap-2.5">
            <ShoppingBag className={`w-5 h-5 ${theme.accentText}`} />
            <h3
              className={`font-display text-lg font-bold ${theme.textPrimary}`}
            >
              Shopping Cart
            </h3>
            <span
              className={`px-2 py-0.5 text-xs font-bold rounded-full ${theme.accentSoft}`}
            >
              {cartTotals.totalItems}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className={`p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className={`px-6 py-3 ${theme.subSurface} border-x-0 border-t-0`}>
          <div className="flex justify-between text-xs mb-1.5">
            <span className={theme.textSecondary}>
              {cartTotals.subtotal >= 500 ? (
                <span className="text-emerald-500 font-bold">
                  Free Express Shipping Unlocked
                </span>
              ) : (
                <>
                  Add{' '}
                  <strong className={theme.accentText}>
                    ${(500 - cartTotals.subtotal).toLocaleString()}
                  </strong>{' '}
                  for Free Express Shipping
                </>
              )}
            </span>
            <span className={`font-mono font-bold ${theme.accentText}`}>
              {Math.min(100, Math.round((cartTotals.subtotal / 500) * 100))}%
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-500/20 rounded-full overflow-hidden">
            <div
              className={`h-full ${theme.ctaGradient} transition-all duration-500`}
              style={{
                width: `${Math.min(
                  100,
                  Math.round((cartTotals.subtotal / 500) * 100)
                )}%`
              }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div
                className={`w-16 h-16 rounded-2xl ${theme.subSurface} flex items-center justify-center ${theme.textMuted} mb-4`}
              >
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4
                className={`font-display text-lg font-bold ${theme.textPrimary}`}
              >
                Your cart is empty
              </h4>
              <p className={`text-xs ${theme.textMuted} mt-1 max-w-xs`}>
                Add electronics, security cameras, or accessories to get
                started.
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.docId}
                className={`${theme.cardSurface} p-3.5 rounded-2xl flex gap-3.5 items-center`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h4
                      className={`font-display text-sm font-bold ${theme.textPrimary} truncate`}
                    >
                      {item.name}
                    </h4>
                    <button
                      type="button"
                      onClick={() => handleRemoveCartItem(item.docId)}
                      className="text-slate-400 hover:text-pink-500 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className={`text-[11px] ${theme.textMuted} truncate mt-0.5`}>
                    {item.color} • {item.variant}
                  </p>
                  <div className="flex items-center justify-between mt-2.5">
                    <span
                      className={`font-display text-sm font-bold ${theme.accentText}`}
                    >
                      ${(Number(item.price) * item.qty).toLocaleString()}
                    </span>
                    <div
                      className={`flex items-center gap-2 ${theme.subSurface} rounded-lg p-1`}
                    >
                      <button
                        type="button"
                        onClick={() => handleUpdateCartQty(item, -1)}
                        className="w-6 h-6 rounded flex items-center justify-center"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleUpdateCartQty(item, 1)}
                        className="w-6 h-6 rounded flex items-center justify-center"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div
            className={`p-6 border-t ${
              theme.isDark ? 'border-white/10' : 'border-slate-900/10'
            } space-y-4`}
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code (try KRISHNA15)"
                className={`flex-1 ${theme.inputSurface} rounded-xl px-3.5 py-2 text-xs uppercase outline-none`}
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className={`px-4 py-2 rounded-xl ${theme.subSurface} text-xs font-bold transition`}
              >
                Apply
              </button>
            </div>

            <div className="space-y-1.5 text-sm">
              <div className={`flex justify-between ${theme.textMuted}`}>
                <span>Subtotal</span>
                <span>${cartTotals.subtotal.toFixed(2)}</span>
              </div>
              {cartTotals.discount > 0 && (
                <div className="flex justify-between text-emerald-500 font-semibold">
                  <span>Promo Discount (15%)</span>
                  <span>-${cartTotals.discount.toFixed(2)}</span>
                </div>
              )}
              <div
                className={`flex justify-between text-base font-bold ${
                  theme.textPrimary
                } pt-2 border-t ${
                  theme.isDark ? 'border-white/10' : 'border-slate-900/10'
                }`}
              >
                <span>Estimated Total</span>
                <span className={`font-display text-xl ${theme.accentText}`}>
                  ${(cartTotals.subtotal - cartTotals.discount).toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                setCheckoutOpen(true);
              }}
              className={`w-full ${theme.ctaGradient} font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2`}
            >
              <Lock className="w-4 h-4" />
              <span>Proceed to Checkout</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
