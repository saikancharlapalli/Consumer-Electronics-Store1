import React from 'react';
import {
  User,
  ArrowLeft,
  LogOut,
  LogIn,
  Package,
  Heart,
  Sliders,
  CheckCircle2
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProfilePage() {
  const {
    theme,
    navigate,
    user,
    isRegisteredUser,
    isAdmin,
    userRole,
    openAdminStudio,
    isFirebaseConfigured,
    profileName,
    setProfileName,
    profileEmail,
    setProfileEmail,
    profileTier,
    setProfileTier,
    handleSaveProfile,
    handleLogout,
    orders,
    adminOrders,
    wishlist,
    setOrdersOpen,
    setWishlistOpen
  } = useStore();

  return (
    <section className="relative z-10 py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider ${theme.textSecondary} hover:opacity-80`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Store</span>
          </button>

          <div className="flex items-center gap-2">
            {!isRegisteredUser ? (
              <button
                type="button"
                onClick={() => navigate('/login')}
                className={`px-3.5 py-2 rounded-xl ${theme.accentBg} text-xs font-bold inline-flex items-center gap-1.5`}
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleLogout}
                className={`px-3.5 py-2 rounded-xl ${theme.subSurface} text-pink-500 text-xs font-bold inline-flex items-center gap-1.5`}
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </div>

        <div className={`${theme.panelSurface} rounded-3xl p-6 sm:p-8 space-y-6`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-2xl ${theme.ctaGradient} flex items-center justify-center shadow-lg`}
              >
                <User className="w-6 h-6" />
              </div>
              <div>
                <h1
                  className={`font-display text-2xl font-bold ${theme.textPrimary}`}
                >
                  {profileName || 'Account Profile'}
                </h1>
                <p className={`text-xs ${theme.textSecondary}`}>
                  {profileEmail} • {profileTier}
                </p>
              </div>
            </div>

            <span
              className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold inline-flex items-center gap-1.5 ${
                isAdmin
                  ? 'bg-[#D4AF37]/15 text-[#EAB308] border border-[#D4AF37]/40'
                  : theme.accentSoft
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>
                {isAdmin
                  ? 'Administrator'
                  : userRole === 'user'
                  ? 'Customer Account'
                  : 'Guest Session'}
              </span>
            </span>
          </div>

          <div className={`${theme.subSurface} p-4 rounded-2xl space-y-2`}>
            <div
              className={`text-[11px] font-mono ${theme.textMuted} uppercase`}
            >
              Account Session ID (
              {isFirebaseConfigured ? 'Firebase' : 'Local Storage'})
            </div>
            <div
              className={`font-mono text-xs ${theme.accentText} break-all ${theme.cardSurface} p-3 rounded-xl`}
            >
              {user?.uid || 'Initializing session...'}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setOrdersOpen(true)}
              className={`${theme.subSurface} p-4 rounded-2xl text-left hover:scale-[1.01] transition`}
            >
              <Package className={`w-5 h-5 ${theme.accentText} mb-2`} />
              <div className={`font-display text-lg font-bold ${theme.textPrimary}`}>
                {isAdmin ? adminOrders.length : orders.length} Orders
              </div>
              <div className={`text-xs ${theme.textMuted}`}>
                {isAdmin ? 'Manage store delivery status' : 'View order tracking'}
              </div>
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              className={`${theme.subSurface} p-4 rounded-2xl text-left hover:scale-[1.01] transition`}
            >
              <Heart className="w-5 h-5 text-pink-500 mb-2" />
              <div className={`font-display text-lg font-bold ${theme.textPrimary}`}>
                {wishlist.length} Saved
              </div>
              <div className={`text-xs ${theme.textMuted}`}>
                View saved products
              </div>
            </button>

            <button
              type="button"
              onClick={openAdminStudio}
              className={`${theme.subSurface} p-4 rounded-2xl text-left hover:scale-[1.01] transition`}
            >
              <Sliders className={`w-5 h-5 ${theme.accentSecondaryText} mb-2`} />
              <div className={`font-display text-lg font-bold ${theme.textPrimary}`}>
                Inventory Manager
              </div>
              <div className={`text-xs ${theme.textMuted}`}>
                {isAdmin ? 'Manage store catalog' : 'Admin login required'}
              </div>
            </button>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1`}>
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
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
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className={`w-full ${theme.inputSurface} rounded-xl px-3.5 py-2.5 text-sm outline-none`}
                />
              </div>
            </div>

            <div>
              <label className={`block text-xs ${theme.textMuted} mb-1`}>
                Membership Plan
              </label>
              <select
                value={profileTier}
                onChange={(e) => setProfileTier(e.target.value)}
                className={`w-full ${theme.inputSurface} rounded-xl px-3.5 py-2.5 text-sm outline-none`}
              >
                <option value="Standard Member">Standard Member</option>
                <option value="Care+ Member">Care+ Member</option>
                <option value="Business Account">Business Account</option>
              </select>
            </div>

            <button
              type="submit"
              className={`w-full ${theme.ctaGradient} font-bold py-3.5 rounded-xl shadow-lg`}
            >
              Save Profile
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
