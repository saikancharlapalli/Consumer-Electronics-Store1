import React from 'react';
import { Heart, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function WishlistDrawer() {
  const {
    theme,
    wishlistOpen,
    setWishlistOpen,
    wishlist,
    products,
    handleAddToCart,
    handleToggleWishlist
  } = useStore();

  if (!wishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        onClick={() => setWishlistOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <div
        className={`absolute right-0 top-0 bottom-0 w-full max-w-md ${theme.drawerSurface} shadow-2xl flex flex-col`}
      >
        <div
          className={`p-6 border-b ${
            theme.isDark ? 'border-white/10' : 'border-slate-900/10'
          } flex items-center justify-between`}
        >
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />
            <h3
              className={`font-display text-lg font-bold ${theme.textPrimary}`}
            >
              Wishlist
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            className={`p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {wishlist.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <Heart className={`w-10 h-10 ${theme.textMuted} mx-auto`} />
              <h4
                className={`font-display text-lg font-bold ${theme.textPrimary}`}
              >
                No saved items yet
              </h4>
              <p className={`text-xs ${theme.textMuted}`}>
                Tap the heart icon on any product card to save it here.
              </p>
            </div>
          ) : (
            wishlist.map((pid) => {
              const product = products.find((p) => p.id === pid);
              if (!product) return null;
              return (
                <div
                  key={pid}
                  className={`${theme.cardSurface} p-3.5 rounded-2xl flex gap-3.5 items-center`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h4
                      className={`font-display text-sm font-bold ${theme.textPrimary} truncate`}
                    >
                      {product.name}
                    </h4>
                    <span
                      className={`font-display text-sm font-bold ${theme.accentText}`}
                    >
                      ${Number(product.price).toLocaleString()}
                    </span>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => {
                          handleAddToCart(product);
                          setWishlistOpen(false);
                        }}
                        className={`px-3 py-1.5 rounded-lg ${theme.accentBg} text-xs font-bold transition`}
                      >
                        Move to Cart
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleWishlist(product)}
                        className={`px-2.5 py-1.5 rounded-lg ${theme.subSurface} text-xs text-pink-500 transition`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
