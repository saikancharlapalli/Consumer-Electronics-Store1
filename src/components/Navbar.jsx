import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  X,
  Heart,
  ShoppingBag,
  Sliders,
  Scale,
  Package,
  User,
  Sun,
  Sunset,
  Crown,
  Sparkles,
  Mic,
  MicOff,
  ArrowRight,
  Menu
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { INTERFACE_THEMES } from '../styles/themes';

const THEME_ORDER = ['emerald', 'sunset', 'alabaster'];

export default function Navbar() {
  const {
    currentPath,
    navigate,
    isRegisteredUser,
    isAdmin,
    openAdminStudio,
    profileName,
    activeThemeId,
    setActiveThemeId,
    theme,
    searchQuery,
    setSearchQuery,
    handleSearchChange,
    searchResultsPreview,
    openQuickView,
    mobileSearchOpen,
    setMobileSearchOpen,
    isListeningVoice,
    handleVoiceSearch,
    setAiAssistantOpen,
    setCompareOpen,
    compareIds,
    setOrdersOpen,
    orders,
    adminOrders,
    setWishlistOpen,
    wishlist,
    setAccountOpen,
    setCartOpen,
    cartTotals,
    showToast
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchPanelRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        searchPanelRef.current &&
        !searchPanelRef.current.contains(event.target)
      ) {
        setMobileSearchOpen(false);
      }
    };
    if (mobileSearchOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [mobileSearchOpen, setMobileSearchOpen]);

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    setMobileSearchOpen(false);
    if (currentPath !== '/' && currentPath !== '/catalog') {
      navigate('/#catalog');
    } else {
      const catalogEl = document.getElementById('catalog');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const cycleTheme = () => {
    const idx = THEME_ORDER.indexOf(activeThemeId);
    const nextId = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    setActiveThemeId(nextId);
    showToast(`Theme switched to ${INTERFACE_THEMES[nextId].name}`, 'cyan');
  };

  const isHomeActive = currentPath === '/';
  const isCatalogActive = currentPath === '/catalog';
  const orderCount = isAdmin ? adminOrders.length : orders.length;

  return (
    <header
      className={`sticky top-0 z-50 ${theme.navSurface} transition-all duration-300`}
    >
      <div className={`h-[3px] w-full ${theme.topStripe}`} />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            navigate('/');
          }}
          className="group flex items-center gap-3 shrink-0 text-left"
        >
          <img
            src="/images/krishna-logo.png"
            alt="Krishna ElectroHub Logo"
            className="w-10 h-10 rounded-xl object-contain shadow-md transition-transform duration-300 group-hover:scale-105 shrink-0"
          />
          <div className="leading-tight">
            <span
              className={`font-display font-bold text-base sm:text-lg tracking-tight ${theme.textPrimary} block whitespace-nowrap`}
            >
              Krishna
            </span>
            <span
              className={`block text-[10px] font-mono font-semibold uppercase tracking-[0.2em] ${theme.accentText} whitespace-nowrap`}
            >
              ElectroHub Studio
            </span>
          </div>
        </button>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            className={`relative px-4 py-2 rounded-full text-sm transition-all whitespace-nowrap ${
              isHomeActive
                ? theme.navActivePill
                : `${theme.textSecondary} hover:opacity-85 font-medium`
            }`}
          >
            <span>Store Home</span>
            {isHomeActive && (
              <span
                className={`absolute left-1/2 -translate-x-1/2 bottom-1 w-6 h-[2px] rounded-full ${theme.navAccentBar}`}
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate('/catalog')}
            className={`relative px-4 py-2 rounded-full text-sm transition-all whitespace-nowrap ${
              isCatalogActive
                ? theme.navActivePill
                : `${theme.textSecondary} hover:opacity-85 font-medium`
            }`}
          >
            <span>Catalog</span>
            {isCatalogActive && (
              <span
                className={`absolute left-1/2 -translate-x-1/2 bottom-1 w-6 h-[2px] rounded-full ${theme.navAccentBar}`}
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className={`relative px-4 py-2 rounded-full text-sm font-medium ${theme.textSecondary} hover:opacity-85 transition-all flex items-center gap-1.5 whitespace-nowrap`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>Compare</span>
            {compareIds.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold leading-none">
                {compareIds.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setOrdersOpen(true)}
            className={`relative px-4 py-2 rounded-full text-sm font-medium ${theme.textSecondary} hover:opacity-85 transition-all flex items-center gap-1.5 whitespace-nowrap`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Orders</span>
            {orderCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold leading-none">
                {orderCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setAiAssistantOpen(true)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold ${theme.accentSoft} hover:opacity-90 transition-all flex items-center gap-1.5 whitespace-nowrap`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Product Help</span>
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={openAdminStudio}
              className="px-3.5 py-1.5 rounded-full bg-[#D4AF37]/20 text-[#EAB308] border border-[#D4AF37]/40 text-xs font-bold flex items-center gap-1.5 whitespace-nowrap"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Inventory</span>
            </button>
          )}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
              mobileSearchOpen ? theme.accentBg : theme.navIconBtn
            }`}
            title="Search products"
            aria-label="Search products"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={cycleTheme}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition ${theme.navIconBtn}`}
            title={`Theme: ${theme.name} (click to switch)`}
            aria-label={`Switch theme (${theme.name})`}
          >
            {activeThemeId === 'emerald' ? (
              <Crown className="w-4 h-4 text-[#EAB308]" />
            ) : activeThemeId === 'sunset' ? (
              <Sunset className="w-4 h-4 text-[#F97316]" />
            ) : (
              <Sun className="w-4 h-4 text-[#FF4D00]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            className={`relative hidden sm:flex w-10 h-10 rounded-full items-center justify-center transition ${theme.navIconBtn}`}
            title="Wishlist"
            aria-label="Wishlist"
          >
            <Heart className="w-4 h-4" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-pink-500 text-white text-[10px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className={`relative w-10 h-10 rounded-full flex items-center justify-center transition ${theme.navIconBtn}`}
            title="Shopping Cart"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartTotals.totalItems > 0 && (
              <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center">
                {cartTotals.totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setAccountOpen(true)}
            className={`relative w-10 h-10 rounded-full flex items-center justify-center transition shadow-md ${
              ['/auth', '/login', '/register', '/admin-login', '/profile'].includes(
                currentPath
              )
                ? theme.accentBg
                : isAdmin
                ? 'bg-[#D4AF37] text-[#0C100E] hover:brightness-110'
                : `${theme.ctaGradient} hover:brightness-105`
            }`}
            title={
              isAdmin
                ? 'Admin Profile & Account'
                : isRegisteredUser
                ? `${profileName} — Profile & Account`
                : 'Account — Profile, Sign In & Register'
            }
            aria-label="Account, profile, sign in and registration"
          >
            {isAdmin ? (
              <Crown className="w-4 h-4" />
            ) : (
              <User className="w-4 h-4" />
            )}
            {isRegisteredUser && !isAdmin && (
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-black/40" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden w-10 h-10 rounded-full flex items-center justify-center transition ${theme.navIconBtn}`}
            title="Menu"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className={`md:hidden border-t ${
            theme.isDark ? 'border-white/10' : 'border-slate-900/10'
          } px-4 py-3 flex flex-wrap items-center gap-2`}
        >
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('/');
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${
              isHomeActive ? theme.navActivePill : `${theme.subSurface} ${theme.textPrimary}`
            }`}
          >
            Store Home
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              navigate('/catalog');
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${
              isCatalogActive
                ? theme.navActivePill
                : `${theme.subSurface} ${theme.textPrimary}`
            }`}
          >
            Catalog
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setCompareOpen(true);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${theme.subSurface} ${theme.textPrimary}`}
          >
            Compare ({compareIds.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setOrdersOpen(true);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${theme.subSurface} ${theme.textPrimary}`}
          >
            Orders ({orderCount})
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setWishlistOpen(true);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${theme.subSurface} ${theme.textPrimary}`}
          >
            Wishlist ({wishlist.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setAiAssistantOpen(true);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${theme.accentSoft}`}
          >
            Product Help
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openAdminStudio();
              }}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#D4AF37]/20 text-[#EAB308]"
            >
              Inventory
            </button>
          )}
        </div>
      )}

      {mobileSearchOpen && (
        <div
          ref={searchPanelRef}
          className={`border-t ${
            theme.isDark ? 'border-white/10' : 'border-slate-900/10'
          } px-4 py-3`}
        >
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search
                className={`w-4 h-4 ${theme.textMuted} absolute left-3.5 top-3 pointer-events-none`}
              />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={
                  isListeningVoice
                    ? 'Listening...'
                    : 'Search smartphones, cameras, laptops, SKUs...'
                }
                className={`w-full ${theme.inputSurface} rounded-full pl-10 pr-20 py-2.5 text-sm outline-none shadow-lg`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className={`absolute right-11 top-2.5 p-1 ${theme.textMuted}`}
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={handleVoiceSearch}
                className={`absolute right-2.5 top-1.5 p-1.5 rounded-full transition ${
                  isListeningVoice
                    ? 'bg-red-500 text-white'
                    : `${theme.subSurface} ${theme.accentText}`
                }`}
                title="Voice Search"
              >
                {isListeningVoice ? (
                  <MicOff className="w-4 h-4" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
              </button>
            </form>

            {searchQuery.trim().length > 0 && (
              <div
                className={`mt-2 rounded-2xl ${theme.panelSurface} overflow-hidden shadow-xl`}
              >
                {searchResultsPreview.length > 0 ? (
                  <>
                    <div className="max-h-72 overflow-y-auto divide-y divide-current/10">
                      {searchResultsPreview.slice(0, 5).map((item) => (
                        <button
                          key={item.id || item.sku}
                          type="button"
                          onClick={() => {
                            openQuickView(item);
                            setMobileSearchOpen(false);
                          }}
                          className="w-full px-3.5 py-2.5 flex items-center gap-3 text-left hover:bg-black/10 transition"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-10 h-10 rounded-lg object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div
                              className={`text-xs font-bold ${theme.textPrimary} truncate`}
                            >
                              {item.name}
                            </div>
                            <div className={`text-[10px] ${theme.textMuted} truncate`}>
                              {item.categoryLabel} • {item.sku}
                            </div>
                          </div>
                          <span
                            className={`text-xs font-mono font-bold ${theme.accentText} shrink-0`}
                          >
                            ${Number(item.price).toLocaleString()}
                          </span>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className={`w-full px-3.5 py-2.5 text-xs font-bold ${theme.subSurface} ${theme.accentText} flex items-center justify-center gap-1.5`}
                    >
                      <span>
                        See all {searchResultsPreview.length} results in Catalog
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <div className={`p-3 text-center text-xs ${theme.textSecondary}`}>
                    No products matching &ldquo;{searchQuery}&rdquo;
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
