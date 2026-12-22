import React from 'react';
import { Lock, X, CreditCard, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CheckoutModal() {
  const {
    theme,
    checkoutOpen,
    setCheckoutOpen,
    checkoutStep,
    setCheckoutStep,
    shippingInfo,
    setShippingInfo,
    cartTotals,
    processingOrder,
    handlePlaceOrder
  } = useStore();

  if (!checkoutOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        onClick={() => setCheckoutOpen(false)}
        className="absolute inset-0 bg-black/65 backdrop-blur-md"
      />
      <div
        className={`relative z-10 w-full max-w-2xl ${theme.panelSurface} rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto`}
      >
        <div
          className={`flex items-center justify-between pb-4 border-b ${
            theme.isDark ? 'border-white/10' : 'border-slate-900/10'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Lock className={`w-5 h-5 ${theme.accentText}`} />
            <h3
              className={`font-display text-xl font-bold ${theme.textPrimary}`}
            >
              Secure Checkout
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setCheckoutOpen(false)}
            className={`p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-3 my-5 text-xs font-mono">
          <span
            className={`px-3 py-1 rounded-full ${
              checkoutStep === 1
                ? `${theme.accentBg} font-bold`
                : `${theme.subSurface} ${theme.textMuted}`
            }`}
          >
            1. SHIPPING ADDRESS
          </span>
          <span className={theme.textMuted}>→</span>
          <span
            className={`px-3 py-1 rounded-full ${
              checkoutStep === 2
                ? `${theme.accentBg} font-bold`
                : `${theme.subSurface} ${theme.textMuted}`
            }`}
          >
            2. PAYMENT & REVIEW
          </span>
        </div>

        <form onSubmit={handlePlaceOrder} className="space-y-5">
          {checkoutStep === 1 ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs ${theme.textMuted} mb-1`}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingInfo.fullName}
                    onChange={(e) =>
                      setShippingInfo({
                        ...shippingInfo,
                        fullName: e.target.value
                      })
                    }
                    className={`w-full ${theme.inputSurface} rounded-xl px-3.5 py-2.5 text-sm outline-none`}
                  />
                </div>
                <div>
                  <label className={`block text-xs ${theme.textMuted} mb-1`}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={shippingInfo.email}
                    onChange={(e) =>
                      setShippingInfo({
                        ...shippingInfo,
                        email: e.target.value
                      })
                    }
                    className={`w-full ${theme.inputSurface} rounded-xl px-3.5 py-2.5 text-sm outline-none`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1`}>
                  Street Address
                </label>
                <input
                  type="text"
                  required
                  value={shippingInfo.address}
                  onChange={(e) =>
                    setShippingInfo({
                      ...shippingInfo,
                      address: e.target.value
                    })
                  }
                  className={`w-full ${theme.inputSurface} rounded-xl px-3.5 py-2.5 text-sm outline-none`}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs ${theme.textMuted} mb-1`}>
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingInfo.city}
                    onChange={(e) =>
                      setShippingInfo({
                        ...shippingInfo,
                        city: e.target.value
                      })
                    }
                    className={`w-full ${theme.inputSurface} rounded-xl px-3.5 py-2.5 text-sm outline-none`}
                  />
                </div>
                <div>
                  <label className={`block text-xs ${theme.textMuted} mb-1`}>
                    Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingInfo.zip}
                    onChange={(e) =>
                      setShippingInfo({
                        ...shippingInfo,
                        zip: e.target.value
                      })
                    }
                    className={`w-full ${theme.inputSurface} rounded-xl px-3.5 py-2.5 text-sm outline-none`}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCheckoutStep(2)}
                className={`w-full ${theme.ctaGradient} font-bold py-3.5 rounded-xl shadow-lg mt-2`}
              >
                Continue to Payment
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div>
                <label className={`block text-xs ${theme.textMuted} mb-2`}>
                  Payment Method
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    'Credit / Debit Card',
                    'Digital Wallet',
                    'Cash on Delivery'
                  ].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() =>
                        setShippingInfo({
                          ...shippingInfo,
                          paymentMethod: method
                        })
                      }
                      className={`p-3 rounded-xl border text-left text-xs font-bold transition ${
                        shippingInfo.paymentMethod === method
                          ? `${theme.accentSoft}`
                          : `${theme.subSurface} ${theme.textSecondary}`
                      }`}
                    >
                      <CreditCard
                        className={`w-4 h-4 ${theme.accentText} mb-1.5`}
                      />
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className={`${theme.subSurface} p-4 rounded-2xl space-y-2 text-xs`}
              >
                <div className={`flex justify-between ${theme.textMuted}`}>
                  <span>Items ({cartTotals.totalItems})</span>
                  <span>${cartTotals.subtotal.toFixed(2)}</span>
                </div>
                {cartTotals.discount > 0 && (
                  <div className="flex justify-between text-emerald-500 font-semibold">
                    <span>Promo Discount (15%)</span>
                    <span>-${cartTotals.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className={`flex justify-between ${theme.textMuted}`}>
                  <span>Estimated Tax (8%)</span>
                  <span>${cartTotals.tax.toFixed(2)}</span>
                </div>
                <div className={`flex justify-between ${theme.textMuted}`}>
                  <span>Express Shipping</span>
                  <span>
                    {cartTotals.shipping === 0
                      ? 'FREE'
                      : `$${cartTotals.shipping.toFixed(2)}`}
                  </span>
                </div>
                <div
                  className={`flex justify-between text-base font-bold ${
                    theme.textPrimary
                  } pt-2 border-t ${
                    theme.isDark ? 'border-white/10' : 'border-slate-900/10'
                  }`}
                >
                  <span>Order Total</span>
                  <span className={`font-display ${theme.accentText}`}>
                    ${cartTotals.grandTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setCheckoutStep(1)}
                  className={`px-5 py-3.5 rounded-xl ${theme.subSurface} ${theme.textPrimary} text-xs font-bold`}
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={processingOrder}
                  className={`flex-1 ${theme.ctaGradient} font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {processingOrder
                      ? 'Placing Order...'
                      : `Place Order — $${cartTotals.grandTotal.toFixed(2)}`}
                  </span>
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
