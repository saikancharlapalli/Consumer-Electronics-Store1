import React from 'react';
import {
  X,
  Star,
  ShoppingBag,
  Scale,
  MessageSquare,
  Send
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getBadgeClass } from '../styles/themes';

export default function QuickViewModal() {
  const {
    theme,
    activeQuickViewProduct,
    setQuickViewProduct,
    selectedColorIdx,
    setSelectedColorIdx,
    selectedVariantIdx,
    setSelectedVariantIdx,
    handleAddToCart,
    handleToggleCompare,
    productReviews,
    profileName,
    reviewRating,
    setReviewRating,
    reviewComment,
    setReviewComment,
    submittingReview,
    handleSubmitReview
  } = useStore();

  if (!activeQuickViewProduct) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        onClick={() => setQuickViewProduct(null)}
        className="absolute inset-0 bg-black/65 backdrop-blur-md"
      />

      <div
        className={`relative z-10 w-full max-w-5xl ${theme.panelSurface} rounded-3xl overflow-hidden max-h-[92vh] flex flex-col md:flex-row`}
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          className={`absolute top-4 right-4 z-20 p-2.5 rounded-xl ${theme.subSurface} ${theme.textPrimary} transition`}
        >
          <X className="w-5 h-5" />
        </button>

        <div
          className={`md:w-1/2 ${theme.subSurface} p-6 sm:p-8 flex flex-col justify-between overflow-y-auto`}
        >
          <div className="flex items-center justify-between">
            <span
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold ${getBadgeClass(
                activeQuickViewProduct.badgeType,
                theme.isDark
              )}`}
            >
              {activeQuickViewProduct.badge}
            </span>
            <span className="text-xs font-mono text-emerald-500 font-bold">
              In Stock: {activeQuickViewProduct.stock} units
            </span>
          </div>

          <div className="my-5 rounded-2xl overflow-hidden shadow-xl">
            <img
              src={activeQuickViewProduct.image}
              onError={(e) => {
                e.currentTarget.src =
                  'https://placehold.co/600x450/0a0f1d/e2e8f0?text=KRISHNA+STORE';
              }}
              alt={activeQuickViewProduct.name}
              className="w-full h-60 sm:h-64 object-cover"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {(activeQuickViewProduct.specs || []).map((s, idx) => (
              <div
                key={`qv-spec-${s.label}-${idx}`}
                className={`${theme.cardSurface} rounded-xl p-3`}
              >
                <div
                  className={`text-[10px] font-mono uppercase ${theme.textMuted}`}
                >
                  {s.label}
                </div>
                <div
                  className={`text-xs font-bold ${theme.textPrimary} mt-0.5`}
                >
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-6">
          <div>
            <span
              className={`text-xs font-mono font-bold ${theme.accentText} uppercase tracking-widest`}
            >
              {activeQuickViewProduct.categoryLabel}
            </span>
            <h2
              className={`font-display text-2xl sm:text-3xl font-bold ${theme.textPrimary} mt-1`}
            >
              {activeQuickViewProduct.name}
            </h2>
            <div className="flex items-center gap-3 mt-2">
              <span
                className={`font-display text-2xl font-bold ${theme.accentText}`}
              >
                ${Number(activeQuickViewProduct.price).toLocaleString()}
              </span>
              {activeQuickViewProduct.oldPrice && (
                <span className={`text-sm ${theme.textMuted} line-through`}>
                  ${Number(activeQuickViewProduct.oldPrice).toLocaleString()}
                </span>
              )}
              <span className="text-xs text-amber-500 font-bold flex items-center gap-1 ml-auto">
                <Star className="w-3.5 h-3.5 fill-amber-500" />
                {activeQuickViewProduct.rating} (
                {activeQuickViewProduct.reviewsCount || 0} reviews)
              </span>
            </div>
          </div>

          <p className={`text-sm ${theme.textSecondary} leading-relaxed`}>
            {activeQuickViewProduct.description}
          </p>

          <div>
            <label
              className={`block text-xs font-mono uppercase ${theme.textMuted} mb-2`}
            >
              Color:{' '}
              <span className={`${theme.textPrimary} font-bold`}>
                {activeQuickViewProduct.colorNames?.[selectedColorIdx] ||
                  'Standard'}
              </span>
            </label>
            <div className="flex items-center gap-3">
              {(activeQuickViewProduct.colors || ['#0f172a']).map(
                (hex, idx) => (
                  <button
                    key={`qv-color-${hex}-${idx}`}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      selectedColorIdx === idx
                        ? 'border-[#FF4D00] scale-110 shadow-md'
                        : 'border-slate-400/40 opacity-75 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                )
              )}
            </div>
          </div>

          <div>
            <label
              className={`block text-xs font-mono uppercase ${theme.textMuted} mb-2`}
            >
              Option
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(activeQuickViewProduct.variants || ['Standard Edition']).map(
                (v, idx) => (
                  <button
                    key={`qv-variant-${v}-${idx}`}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border text-left transition-all ${
                      selectedVariantIdx === idx
                        ? `${theme.accentSoft}`
                        : `${theme.subSurface} ${theme.textSecondary}`
                    }`}
                  >
                    {v}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              disabled={Number(activeQuickViewProduct.stock) <= 0}
              onClick={() => {
                handleAddToCart(
                  activeQuickViewProduct,
                  activeQuickViewProduct.colorNames?.[selectedColorIdx],
                  activeQuickViewProduct.variants?.[selectedVariantIdx]
                );
                setQuickViewProduct(null);
              }}
              className={`flex-1 ${theme.ctaGradient} font-bold py-3.5 px-6 rounded-xl shadow-lg hover:scale-[1.01] transition-all flex items-center justify-center gap-2 disabled:opacity-40`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>
                {Number(activeQuickViewProduct.stock) <= 0
                  ? 'Sold Out'
                  : `Add to Cart — $${Number(
                      activeQuickViewProduct.price
                    ).toLocaleString()}`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleToggleCompare(activeQuickViewProduct)}
              className={`p-3.5 rounded-xl ${theme.subSurface} ${theme.accentText} transition`}
              title="Add to Compare"
            >
              <Scale className="w-5 h-5" />
            </button>
          </div>

          <div
            className={`pt-5 border-t ${
              theme.isDark ? 'border-white/10' : 'border-slate-900/10'
            } space-y-4`}
          >
            <div className="flex items-center justify-between">
              <h4
                className={`font-display text-sm font-bold ${theme.textPrimary} flex items-center gap-2`}
              >
                <MessageSquare className={`w-4 h-4 ${theme.accentText}`} />
                <span>Customer Reviews</span>
              </h4>
              <span className={`text-xs ${theme.textMuted}`}>
                {productReviews.length} review
                {productReviews.length === 1 ? '' : 's'}
              </span>
            </div>

            <form
              onSubmit={handleSubmitReview}
              className={`${theme.subSurface} p-3.5 rounded-2xl space-y-2.5`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-xs ${theme.textSecondary}`}>
                  Reviewing as <strong>{profileName}</strong>
                </span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="p-0.5"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          star <= reviewRating
                            ? 'text-amber-500 fill-amber-500'
                            : 'text-slate-400'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Write a review..."
                  className={`flex-1 ${theme.inputSurface} rounded-xl px-3 py-2 text-xs outline-none`}
                />
                <button
                  type="submit"
                  disabled={submittingReview}
                  className={`px-3.5 py-2 rounded-xl ${theme.accentBg} font-bold text-xs flex items-center gap-1 transition`}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Post</span>
                </button>
              </div>
            </form>

            <div className="space-y-2.5 max-h-40 overflow-y-auto pr-1">
              {productReviews.length === 0 ? (
                <p className={`text-xs ${theme.textMuted} italic`}>
                  No reviews yet. Be the first customer to review this product.
                </p>
              ) : (
                productReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className={`p-3 rounded-xl ${theme.subSurface} space-y-1`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className={`font-bold ${theme.accentText}`}>
                        {rev.author}
                      </span>
                      <span className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-500" />
                        ))}
                      </span>
                    </div>
                    <p className={`text-xs ${theme.textSecondary}`}>
                      {rev.comment}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
