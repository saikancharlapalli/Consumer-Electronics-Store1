import React from 'react';
import {
  Plus,
  Zap,
  ArrowRight,
  ArrowUpRight,
  Sliders,
  Scale
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/catalog';
import { getBadgeClass } from '../styles/themes';
import CategoryIcon from './CategoryIcon';

export default function HeroSection() {
  const {
    theme,
    products,
    flagshipProduct,
    flashDealProduct,
    formattedCountdown,
    heroCardRef,
    tiltStyle,
    handleHeroMouseMove,
    handleHeroMouseLeave,
    openQuickView,
    handleAddToCart,
    setPromoInput,
    setPromoDiscountRate,
    openAdminStudio,
    setCompareOpen,
    compareIds,
    currentCategory,
    setCurrentCategory,
    profileName,
    showToast,
    navigate,
    setAccountOpen,
    isAdmin
  } = useStore();

  return (
    <>
      <section id="top" className="relative z-10 pt-8 pb-12 lg:pt-12 lg:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div
              className={`lg:col-span-7 rounded-[2rem] ${theme.cardSurface} p-6 sm:p-9 flex flex-col justify-between relative overflow-hidden`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${theme.accentSoft} text-[11px] font-mono font-bold tracking-wider`}
                >
                  <span>POWERING YOUR DIGITAL LIFESTYLE</span>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className={theme.textMuted}>PROMO:</span>
                  <button
                    type="button"
                    onClick={() => {
                      setPromoInput('KRISHNA15');
                      setPromoDiscountRate(0.15);
                      showToast('Promo KRISHNA15 applied (15% off).', 'emerald');
                    }}
                    className={`px-2.5 py-1 rounded-lg ${theme.subSurface} font-bold ${theme.accentText} hover:scale-105 transition`}
                  >
                    KRISHNA15 (-15%)
                  </button>
                </div>
              </div>

              <div className="space-y-4 max-w-2xl">
                <h1
                  className={`font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.06] ${theme.textPrimary}`}
                >
                  Consumer <br />
                  <span className={theme.heroGradientText}>
                    Electronics.
                  </span>
                </h1>

                <p
                  className={`${theme.textSecondary} text-sm sm:text-base max-w-xl leading-relaxed`}
                >
                  Studio headphones, OLED laptops, smart security cameras, and
                  digital styluses backed by a 2-year warranty and same-day
                  shipping.
                </p>
              </div>

              <div
                ref={heroCardRef}
                onMouseMove={handleHeroMouseMove}
                onMouseLeave={handleHeroMouseLeave}
                onClick={() => openQuickView(flagshipProduct)}
                style={{
                  ...tiltStyle,
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.15s ease-out'
                }}
                className={`my-7 rounded-2xl ${theme.subSurface} p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5 cursor-pointer group`}
              >
                <div className="relative w-full sm:w-44 h-40 rounded-xl overflow-hidden shrink-0 bg-black/10">
                  <img
                    src={flagshipProduct.image}
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://placehold.co/600x450/0a0f1d/e2e8f0?text=KRISHNA+STORE';
                    }}
                    alt={flagshipProduct.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="flex-1 space-y-2 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${getBadgeClass(
                        flagshipProduct.badgeType,
                        theme.isDark
                      )}`}
                    >
                      {flagshipProduct.badge}
                    </span>
                    <span className="text-xs font-mono text-emerald-500 font-semibold">
                      {flagshipProduct.stock} in stock
                    </span>
                  </div>
                  <h3
                    className={`font-display text-xl font-bold ${theme.textPrimary}`}
                  >
                    {flagshipProduct.name}
                  </h3>
                  <p className={`text-xs ${theme.textSecondary} line-clamp-2`}>
                    {flagshipProduct.description}
                  </p>
                  <div className="pt-1 flex items-center justify-center sm:justify-start gap-4">
                    <span
                      className={`font-display text-2xl font-bold ${theme.textPrimary}`}
                    >
                      ${Number(flagshipProduct.price).toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(flagshipProduct);
                      }}
                      className={`px-4 py-2 rounded-xl ${theme.accentBg} text-xs font-bold shadow-sm flex items-center gap-1.5`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/catalog')}
                    className={`${theme.ctaGradient} font-bold px-6 py-3.5 rounded-xl shadow-lg hover:scale-[1.02] transition-all flex items-center gap-2 text-sm`}
                  >
                    <span>Browse Catalog</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={openAdminStudio}
                      className={`px-5 py-3.5 rounded-xl ${theme.subSurface} ${theme.textPrimary} font-semibold text-sm hover:opacity-85 transition flex items-center gap-2`}
                    >
                      <Sliders className="w-4 h-4" />
                      <span>Inventory Manager</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setAccountOpen(true)}
                  className="text-xs font-mono hover:underline text-left"
                >
                  <span className={theme.textMuted}>Signed in as: </span>
                  <span className={`font-bold ${theme.textPrimary}`}>
                    {profileName}
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <div
                className={`rounded-[2rem] ${theme.royalCardSurface} p-6 sm:p-7 flex-1 flex flex-col justify-between relative overflow-hidden`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FDE047]">
                    <Zap className="w-4 h-4 fill-current" />
                    <span>Limited-Time Deal</span>
                  </span>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#D4AF37] text-[#0C100E] font-bold shadow-sm">
                    SAVE $250
                  </span>
                </div>

                <div className="my-4 flex items-center gap-4">
                  <img
                    src={flashDealProduct.image}
                    alt={flashDealProduct.name}
                    className="w-24 h-24 rounded-2xl object-cover shrink-0 border border-white/15 shadow-lg"
                  />
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#F7F5EE]">
                      {flashDealProduct.name}
                    </h2>
                    <p className="text-xs text-[#C8D5CE] mt-1 line-clamp-2">
                      {flashDealProduct.specs?.[0]?.value} •{' '}
                      {flashDealProduct.specs?.[1]?.value}
                    </p>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-display text-xl font-bold text-[#FDE047]">
                        ${Number(flashDealProduct.price).toLocaleString()}
                      </span>
                      <span className="text-xs line-through text-[#8CA196]">
                        $
                        {Number(flashDealProduct.oldPrice || 2149).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 my-2">
                  <div className="bg-black/30 backdrop-blur-md border border-[#D4AF37]/25 py-2.5 rounded-xl text-center">
                    <div className="font-display text-xl font-bold text-[#F7F5EE]">
                      {formattedCountdown.hrs}
                    </div>
                    <div className="text-[10px] font-mono uppercase text-[#C8D5CE]">
                      Hours
                    </div>
                  </div>
                  <div className="bg-black/30 backdrop-blur-md border border-[#D4AF37]/25 py-2.5 rounded-xl text-center">
                    <div className="font-display text-xl font-bold text-[#F7F5EE]">
                      {formattedCountdown.mins}
                    </div>
                    <div className="text-[10px] font-mono uppercase text-[#C8D5CE]">
                      Mins
                    </div>
                  </div>
                  <div className="bg-black/30 backdrop-blur-md border border-[#D4AF37]/25 py-2.5 rounded-xl text-center">
                    <div className="font-display text-xl font-bold text-[#FDE047]">
                      {formattedCountdown.secs}
                    </div>
                    <div className="text-[10px] font-mono uppercase text-[#C8D5CE]">
                      Secs
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openQuickView(flashDealProduct)}
                  className="mt-3 w-full py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#EAB308] hover:brightness-110 text-[#0C100E] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition"
                >
                  <span>View Deal ({flashDealProduct.stock} Left)</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div
                className={`rounded-[2rem] ${theme.cardSurface} p-6 sm:p-7 flex flex-col justify-between`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-xs font-mono font-bold uppercase tracking-wider ${theme.textSecondary}`}
                  >
                    Shop by Category
                  </span>
                  <span className={`text-xs font-mono ${theme.accentText}`}>
                    {products.length} Products
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => {
                    const count = products.filter(
                      (p) => p.category === cat.id
                    ).length;
                    const isSelected = currentCategory === cat.id;
                    return (
                      <a
                        key={cat.id}
                        href="#catalog-products"
                        onClick={() => setCurrentCategory(cat.id)}
                        className={`p-3 rounded-2xl border transition-all flex flex-col justify-between ${
                          isSelected
                            ? `${theme.accentBg} border-transparent shadow-md`
                            : `${theme.subSurface} ${theme.textPrimary} hover:scale-[1.02]`
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <CategoryIcon categoryId={cat.id} className="w-4 h-4" />
                          <span className="text-[11px] font-mono opacity-75">
                            {count}
                          </span>
                        </div>
                        <span className="text-xs font-bold mt-2 truncate">
                          {cat.label}
                        </span>
                      </a>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => setCompareOpen(true)}
                    className={`p-3 rounded-2xl ${theme.accentSoft} flex flex-col justify-between text-left hover:scale-[1.02] transition`}
                  >
                    <div className="flex items-center justify-between">
                      <Scale className="w-4 h-4" />
                      <span className="text-[11px] font-mono font-bold">
                        {compareIds.length}/3
                      </span>
                    </div>
                    <span className="text-xs font-bold mt-2">Compare</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav
        aria-label="Store highlights"
        className={`relative z-10 py-3.5 overflow-hidden border-y ${
          theme.isDark
            ? 'border-white/10 bg-white/[0.02] text-[#C8D5CE]'
            : 'border-slate-900/10 bg-slate-900/[0.03] text-slate-700'
        }`}
      >
        <div className="animate-marquee items-center gap-12 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.25em]">
          {[1, 2].map((loop) => (
            <div key={loop} className="flex items-center gap-12 shrink-0">
              <span>✦ FREE EXPRESS SHIPPING OVER $500</span>
              <span className="opacity-40" aria-hidden="true">
                ·
              </span>
              <span>✦ 2-YEAR STANDARD WARRANTY</span>
              <span className="opacity-40" aria-hidden="true">
                ·
              </span>
              <span>✦ 30-DAY EASY RETURNS</span>
              <span className="opacity-40" aria-hidden="true">
                ·
              </span>
              <span>✦ SAME-DAY DISPATCH BEFORE 4 PM</span>
              <span className="opacity-40" aria-hidden="true">
                ·
              </span>
              <span>✦ VERIFIED CUSTOMER REVIEWS</span>
              <span className="opacity-40" aria-hidden="true">
                ·
              </span>
            </div>
          ))}
        </div>
      </nav>
    </>
  );
}
