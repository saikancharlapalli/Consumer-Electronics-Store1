import React from 'react';
import {
  Plus,
  ChevronDown,
  Scale,
  SearchX,
  X,
  Heart,
  Eye,
  Star,
  ShoppingCart,
  ArrowLeft,
  ArrowRight,
  LayoutGrid
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/catalog';
import { getBadgeClass } from '../styles/themes';
import CategoryIcon from './CategoryIcon';

const CATEGORY_SUBTITLES = {
  mobiles: 'Flagship 5G & Foldable OLED',
  security: '4K Night Vision & Solar AI',
  pens: '16K Pressure & Laser Styluses',
  audio: 'Studio ANC & Planar Earbuds',
  laptops: '240Hz OLED & RTX Workstations',
  wearables: 'Sapphire Watches & AR Glasses',
  peripherals: '8000Hz Keyboards & TB5 Docks',
  drones: '8K Gimbal & Sub-249g FPV'
};

export default function CatalogSection() {
  const {
    currentPath,
    navigate,
    theme,
    products,
    filteredProducts,
    loadingProducts,
    currentCategory,
    setCurrentCategory,
    setSearchQuery,
    sortBy,
    setSortBy,
    isAdmin,
    openAdminStudio,
    compareIds,
    setCompareIds,
    setCompareOpen,
    wishlist,
    handleToggleWishlist,
    handleToggleCompare,
    openQuickView,
    handleAddToCart
  } = useStore();

  const departmentCategories = CATEGORIES.filter((c) => c.id !== 'all');
  const activeCategoryObj = CATEGORIES.find((c) => c.id === currentCategory);

  const handleSelectDepartment = (catId) => {
    setCurrentCategory(catId);
    const gridEl = document.getElementById('catalog-products');
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="catalog"
      className="relative z-10 py-14 sm:py-20 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {currentPath === '/catalog' && (
          <button
            type="button"
            onClick={() => navigate('/')}
            className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider ${theme.textSecondary} hover:opacity-80 mb-6`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        )}

        {/* Explore By Category (Image Card Grid — no 3rd navbar) */}
        <div className="mb-14 sm:mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <span
                className={`${theme.accentText} font-mono text-xs uppercase tracking-[0.22em] font-bold`}
              >
                Curated Departments
              </span>
              <h2
                className={`font-display text-3xl sm:text-4xl font-bold ${theme.textPrimary} mt-1`}
              >
                Explore By Category
              </h2>
            </div>

            <button
              type="button"
              onClick={() => handleSelectDepartment('all')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition self-start sm:self-auto ${
                currentCategory === 'all'
                  ? theme.navActivePill
                  : `${theme.cardSurface} ${theme.textSecondary} hover:opacity-90`
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>All Products ({products.length})</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {departmentCategories.map((cat) => {
              const catProducts = products.filter((p) => p.category === cat.id);
              const previewImage = catProducts[0]?.image;
              const isSelected = currentCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectDepartment(cat.id)}
                  className={`${theme.cardSurface} rounded-2xl overflow-hidden text-left group transition-all duration-300 flex flex-col ${
                    isSelected
                      ? 'ring-2 ring-[#D4AF37] border-[#D4AF37]/60 scale-[1.01]'
                      : ''
                  }`}
                >
                  <div
                    className={`relative h-40 w-full overflow-hidden ${theme.subSurface}`}
                  >
                    {previewImage && (
                      <img
                        src={previewImage}
                        alt={cat.label}
                        onError={(e) => {
                          e.currentTarget.src = `https://placehold.co/600x400/0a0f1d/e2e8f0?text=${encodeURIComponent(
                            cat.label
                          )}`;
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-white text-[11px] font-mono font-bold">
                      {catProducts.length}{' '}
                      {catProducts.length === 1 ? 'Model' : 'Models'}
                    </span>
                  </div>

                  <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div
                        className={`font-display text-base font-bold ${theme.textPrimary} flex items-center gap-2`}
                      >
                        <CategoryIcon
                          categoryId={cat.id}
                          className={`w-4 h-4 shrink-0 ${theme.accentText}`}
                        />
                        <span>{cat.label}</span>
                      </div>
                      <p className={`text-xs ${theme.textMuted} mt-1 line-clamp-1`}>
                        {CATEGORY_SUBTITLES[cat.id] || 'Curated hardware collection'}
                      </p>
                    </div>

                    <span
                      className={`pt-2 inline-flex items-center gap-1.5 text-xs font-bold ${theme.accentText}`}
                    >
                      <span>
                        {isSelected ? 'Selected Category' : 'Browse Collection'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="catalog-products"
          className="scroll-mt-24 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
        >
          <div>
            <span
              className={`${theme.accentText} font-mono text-xs uppercase tracking-widest font-bold`}
            >
              Product Catalog
            </span>
            <h2
              className={`font-display text-3xl sm:text-4xl font-bold ${theme.textPrimary} mt-1`}
            >
              {currentCategory === 'all'
                ? 'All Consumer Electronics'
                : activeCategoryObj?.label || 'Filtered Electronics'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {currentCategory !== 'all' && (
              <button
                type="button"
                onClick={() => setCurrentCategory('all')}
                className={`px-3 py-2 rounded-xl ${theme.accentSoft} text-xs font-bold flex items-center gap-1.5 transition hover:opacity-90`}
              >
                <X className="w-3.5 h-3.5" />
                <span>Show All</span>
              </button>
            )}

            <span className={`text-xs font-mono ${theme.textMuted} mr-1`}>
              {filteredProducts.length} product
              {filteredProducts.length === 1 ? '' : 's'}
            </span>

            {isAdmin && (
              <button
                type="button"
                onClick={openAdminStudio}
                className={`px-3.5 py-2.5 rounded-xl ${theme.accentSoft} text-xs font-bold flex items-center gap-1.5 transition hover:scale-[1.02]`}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Product</span>
              </button>
            )}

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={`appearance-none ${theme.inputSurface} rounded-xl pl-4 pr-10 py-2.5 text-xs font-semibold outline-none cursor-pointer transition`}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
              <ChevronDown
                className={`w-4 h-4 ${theme.textMuted} absolute right-3.5 top-2.5 pointer-events-none`}
              />
            </div>
          </div>
        </div>

        {compareIds.length > 0 && (
          <div
            className={`mb-8 ${theme.panelSurface} p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4`}
          >
            <div className="flex items-center gap-3">
              <Scale className={`w-5 h-5 ${theme.accentText}`} />
              <span className={`text-sm font-bold ${theme.textPrimary}`}>
                Compare Products ({compareIds.length}/3 selected)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className={`px-3 py-1.5 rounded-lg text-xs ${theme.textMuted} hover:underline`}
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className={`px-4 py-2 rounded-xl ${theme.accentBg} text-xs font-bold transition shadow-md`}
              >
                Compare Side-by-Side
              </button>
            </div>
          </div>
        )}

        {loadingProducts ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className={`${theme.cardSurface} rounded-3xl p-5 h-96 animate-pulse flex flex-col justify-between`}
              >
                <div className={`h-48 ${theme.subSurface} rounded-2xl`} />
                <div className="space-y-3">
                  <div className={`h-4 ${theme.subSurface} rounded w-1/2`} />
                  <div className={`h-6 ${theme.subSurface} rounded w-3/4`} />
                  <div className={`h-10 ${theme.subSurface} rounded-xl`} />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className={`py-20 text-center ${theme.cardSurface} rounded-3xl`}>
            <div
              className={`w-16 h-16 rounded-2xl ${theme.subSurface} flex items-center justify-center mx-auto mb-4 ${theme.textMuted}`}
            >
              <SearchX className="w-8 h-8" />
            </div>
            <h3
              className={`font-display text-xl font-bold ${theme.textPrimary}`}
            >
              No matching products found
            </h3>
            <p
              className={`${theme.textSecondary} text-sm mt-1 max-w-md mx-auto`}
            >
              Try clearing your search filter or choosing another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCurrentCategory('all');
                setSortBy('featured');
              }}
              className={`mt-6 px-5 py-2.5 rounded-xl ${theme.accentBg} font-bold text-sm transition`}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product, productIdx) => {
              const productKey =
                product.id || product.sku || `prod-${productIdx}`;
              const isWishlisted = wishlist.includes(product.id);
              const isCompared = compareIds.includes(product.id);
              const stockNum = Number(product.stock ?? 0);
              const isOutOfStock = stockNum <= 0;
              const isLowStock = stockNum > 0 && stockNum <= 6;

              return (
                <div
                  key={productKey}
                  className={`${theme.cardSurface} rounded-3xl p-4 flex flex-col justify-between group relative overflow-hidden`}
                >
                  <div>
                    <div
                      className={`relative rounded-2xl overflow-hidden ${theme.subSurface} h-52 mb-4`}
                    >
                      <img
                        src={product.image}
                        onError={(e) => {
                          e.currentTarget.src = `https://placehold.co/600x450/0a0f1d/e2e8f0?text=${encodeURIComponent(
                            product.name
                          )}`;
                        }}
                        alt={product.name}
                        onClick={() => openQuickView(product)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                      />

                      <span
                        className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold tracking-wider shadow-sm ${getBadgeClass(
                          product.badgeType,
                          theme.isDark
                        )}`}
                      >
                        {product.badge}
                      </span>

                      <div className="absolute top-3 right-3 flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleWishlist(product)}
                          className={`w-9 h-9 rounded-xl ${theme.panelSurface} flex items-center justify-center transition-all hover:scale-110 ${
                            isWishlisted
                              ? 'text-pink-500 border-pink-500/50'
                              : theme.textPrimary
                          }`}
                          title="Save to Wishlist"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isWishlisted ? 'fill-pink-500' : ''
                            }`}
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleCompare(product)}
                          className={`w-9 h-9 rounded-xl ${theme.panelSurface} flex items-center justify-center transition-all hover:scale-110 ${
                            isCompared
                              ? `${theme.accentText} ring-2 ring-current`
                              : theme.textPrimary
                          }`}
                          title="Compare product"
                        >
                          <Scale className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => openQuickView(product)}
                        className={`absolute bottom-3 inset-x-3 py-2 rounded-xl ${theme.panelSurface} text-xs font-bold ${theme.textPrimary} opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-1.5 shadow-lg`}
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Quick View & Reviews</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span
                        className={`${theme.accentText} font-mono font-bold uppercase tracking-wider`}
                      >
                        {product.categoryLabel}
                      </span>
                      <span className="flex items-center gap-1 text-amber-500 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-500" />
                        {product.rating}{' '}
                        <span className={`${theme.textMuted} font-normal`}>
                          ({product.reviewsCount || 0})
                        </span>
                      </span>
                    </div>

                    <h3
                      onClick={() => openQuickView(product)}
                      className={`font-display text-lg font-bold ${theme.textPrimary} transition-colors cursor-pointer line-clamp-1`}
                    >
                      {product.name}
                    </h3>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        {(product.colors || ['#0f172a', '#FF4D00']).map(
                          (hex, i) => (
                            <span
                              key={`${productKey}-color-${i}`}
                              className="w-3.5 h-3.5 rounded-full border border-black/20 shadow-inner"
                              style={{ backgroundColor: hex }}
                            />
                          )
                        )}
                      </div>

                      <span
                        className={`text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md ${
                          isOutOfStock
                            ? 'bg-red-500/15 text-red-500'
                            : isLowStock
                            ? 'bg-amber-500/15 text-amber-500'
                            : 'bg-emerald-500/15 text-emerald-500'
                        }`}
                      >
                        {isOutOfStock
                          ? 'Sold Out'
                          : isLowStock
                          ? `Low: ${stockNum} left`
                          : `In Stock: ${stockNum}`}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`pt-4 mt-4 border-t ${
                      theme.isDark ? 'border-white/10' : 'border-slate-900/10'
                    } flex items-center justify-between`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`font-display text-xl font-bold ${theme.textPrimary}`}
                      >
                        ${Number(product.price).toLocaleString()}
                      </span>
                      {product.oldPrice && (
                        <span
                          className={`text-xs ${theme.textMuted} line-through`}
                        >
                          ${Number(product.oldPrice).toLocaleString()}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={isOutOfStock}
                      onClick={() => handleAddToCart(product)}
                      className={`px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 ${
                        isOutOfStock
                          ? 'opacity-40 cursor-not-allowed bg-slate-500/20'
                          : `${theme.accentBg} shadow-sm active:scale-95`
                      }`}
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>{isOutOfStock ? 'Sold Out' : 'Add'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
