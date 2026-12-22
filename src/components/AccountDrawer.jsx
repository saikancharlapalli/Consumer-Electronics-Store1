import React, { useState, useEffect } from 'react';
import {
  User,
  Crown,
  X,
  LogIn,
  LogOut,
  UserPlus,
  Mail,
  Lock,
  ArrowUpRight,
  Package,
  Heart,
  Sliders,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function AccountDrawer() {
  const {
    theme,
    navigate,
    accountOpen,
    setAccountOpen,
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
    pendingAuthEmail,
    setPendingAuthEmail,
    authLoading,
    authError,
    setAuthError,
    handleLogin,
    handleRegister,
    handleSaveProfile,
    handleLogout,
    orders,
    adminOrders,
    wishlist,
    setOrdersOpen,
    setWishlistOpen
  } = useStore();

  const [activeTab, setActiveTab] = useState('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regTier, setRegTier] = useState('Standard Member');
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    if (!accountOpen) return;
    setLocalError('');
    setAuthError('');
    setActiveTab(isRegisteredUser || isAdmin ? 'profile' : 'login');
  }, [accountOpen, isRegisteredUser, isAdmin, setAuthError]);

  useEffect(() => {
    if (pendingAuthEmail) {
      setLoginEmail(pendingAuthEmail);
      setRegEmail(pendingAuthEmail);
    }
  }, [pendingAuthEmail]);

  if (!accountOpen) return null;

  const switchTab = (nextTab) => {
    setActiveTab(nextTab);
    setLocalError('');
    setAuthError('');
  };

  const onSignInSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    if (!loginEmail.trim() || !loginPassword) return;
    await handleLogin(
      { email: loginEmail, password: loginPassword },
      {
        stayInDrawer: true,
        onSuccess: () => {
          setLoginPassword('');
          setActiveTab('profile');
        },
        onNeedRegister: () => {
          setActiveTab('register');
        }
      }
    );
  };

  const onRegisterSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    if (regPassword !== regConfirmPassword) {
      setLocalError('Passwords do not match.');
      return;
    }
    if (regPassword.length < 6) {
      setLocalError('Password must be at least 6 characters.');
      return;
    }
    const ok = await handleRegister(
      {
        name: regName,
        email: regEmail,
        password: regPassword,
        tier: regTier
      },
      {
        stayInDrawer: true,
        onSuccess: () => {
          setRegName('');
          setRegPassword('');
          setRegConfirmPassword('');
          setLoginPassword('');
          setActiveTab('login');
        }
      }
    );
    if (ok) {
      setLocalError('');
    }
  };

  const activeError = localError || authError;

  return (
    <div className="fixed inset-0 z-50">
      <div
        onClick={() => setAccountOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <div
        className={`absolute right-0 top-0 bottom-0 w-full max-w-md ${theme.drawerSurface} shadow-2xl flex flex-col justify-between p-6 overflow-y-auto`}
      >
        <div className="space-y-5">
          <div
            className={`flex items-center justify-between pb-4 border-b ${
              theme.isDark ? 'border-white/10' : 'border-slate-900/10'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {isAdmin ? (
                <Crown className="w-5 h-5 text-[#EAB308]" />
              ) : (
                <User className={`w-5 h-5 ${theme.accentText}`} />
              )}
              <div>
                <h3
                  className={`font-display text-lg font-bold ${theme.textPrimary}`}
                >
                  {isAdmin
                    ? 'Admin Account'
                    : isRegisteredUser
                    ? profileName || 'Account Profile'
                    : 'Account & Access'}
                </h3>
                <p className={`text-[11px] ${theme.textMuted}`}>
                  Profile, Sign In & Registration
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAccountOpen(false)}
              className={`p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary}`}
              aria-label="Close account panel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className={`grid ${
              isRegisteredUser || isAdmin ? 'grid-cols-2' : 'grid-cols-3'
            } gap-1.5 p-1 rounded-2xl ${theme.subSurface}`}
          >
            <button
              type="button"
              onClick={() => switchTab('profile')}
              className={`py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                activeTab === 'profile'
                  ? theme.accentBg
                  : `${theme.textSecondary} hover:opacity-85`
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Profile</span>
            </button>

            <button
              type="button"
              onClick={() => switchTab('login')}
              className={`py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                activeTab === 'login'
                  ? theme.accentBg
                  : `${theme.textSecondary} hover:opacity-85`
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{isRegisteredUser || isAdmin ? 'Switch User' : 'Sign In'}</span>
            </button>

            {!(isRegisteredUser || isAdmin) && (
              <button
                type="button"
                onClick={() => switchTab('register')}
                className={`py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                  activeTab === 'register'
                    ? theme.accentBg
                    : `${theme.textSecondary} hover:opacity-85`
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Register</span>
              </button>
            )}
          </div>

          {(isRegisteredUser || isAdmin) && (
            <div
              className={`p-3.5 rounded-2xl ${theme.subSurface} flex items-center justify-between gap-3`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-500">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    Signed in as {profileName || (isAdmin ? 'Admin' : 'Customer')}
                  </span>
                </div>
                <p className={`text-[11px] ${theme.textMuted} truncate mt-0.5`}>
                  {profileEmail}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleLogout({
                    stayInDrawer: true,
                    onSuccess: () => switchTab('login')
                  })
                }
                className={`px-2.5 py-1.5 rounded-xl ${theme.cardSurface} text-pink-500 text-xs font-bold flex items-center gap-1 shrink-0`}
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}

          {activeError && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{activeError}</span>
            </div>
          )}

          {activeTab === 'login' && (
            <form onSubmit={onSignInSubmit} className="space-y-4">
              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1.5`}>
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className={`w-4 h-4 ${theme.textMuted} absolute left-3.5 top-3`}
                  />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => {
                      setLoginEmail(e.target.value);
                      setPendingAuthEmail(e.target.value);
                      if (authError) setAuthError('');
                      if (localError) setLocalError('');
                    }}
                    placeholder="you@example.com"
                    className={`w-full ${theme.inputSurface} rounded-xl pl-10 pr-3.5 py-2.5 text-sm outline-none`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1.5`}>
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className={`w-4 h-4 ${theme.textMuted} absolute left-3.5 top-3`}
                  />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={loginPassword}
                    onChange={(e) => {
                      setLoginPassword(e.target.value);
                      if (authError) setAuthError('');
                      if (localError) setLocalError('');
                    }}
                    placeholder="Enter your password"
                    className={`w-full ${theme.inputSurface} rounded-xl pl-10 pr-3.5 py-2.5 text-sm outline-none`}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className={`w-full ${theme.ctaGradient} font-bold py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 transition hover:scale-[1.01] disabled:opacity-60`}
              >
                <LogIn className="w-4 h-4" />
                <span>{authLoading ? 'Signing in...' : 'Sign In'}</span>
              </button>

              {!(isRegisteredUser || isAdmin) && (
                <button
                  type="button"
                  onClick={() => switchTab('register')}
                  className={`w-full text-xs font-semibold ${theme.accentText} hover:underline py-1`}
                >
                  New customer? Create an account
                </button>
              )}
            </form>
          )}

          {activeTab === 'register' && (
            <form onSubmit={onRegisterSubmit} className="space-y-3.5">
              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1`}>
                  Full Name
                </label>
                <div className="relative">
                  <User
                    className={`w-4 h-4 ${theme.textMuted} absolute left-3.5 top-3`}
                  />
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Rahul Sharma"
                    className={`w-full ${theme.inputSurface} rounded-xl pl-10 pr-3.5 py-2.5 text-sm outline-none`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1`}>
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className={`w-4 h-4 ${theme.textMuted} absolute left-3.5 top-3`}
                  />
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => {
                      setRegEmail(e.target.value);
                      setPendingAuthEmail(e.target.value);
                      if (authError) setAuthError('');
                    }}
                    placeholder="you@example.com"
                    className={`w-full ${theme.inputSurface} rounded-xl pl-10 pr-3.5 py-2.5 text-sm outline-none`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className={`block text-xs ${theme.textMuted} mb-1`}>
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Min 6 chars"
                    className={`w-full ${theme.inputSurface} rounded-xl px-3.5 py-2.5 text-sm outline-none`}
                  />
                </div>
                <div>
                  <label className={`block text-xs ${theme.textMuted} mb-1`}>
                    Confirm
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="Repeat"
                    className={`w-full ${theme.inputSurface} rounded-xl px-3.5 py-2.5 text-sm outline-none`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1`}>
                  Membership Plan
                </label>
                <select
                  value={regTier}
                  onChange={(e) => setRegTier(e.target.value)}
                  className={`w-full ${theme.inputSurface} rounded-xl px-3.5 py-2.5 text-sm outline-none`}
                >
                  <option value="Standard Member">Standard Member (Free)</option>
                  <option value="Care+ Member">Care+ Member (Priority Support)</option>
                  <option value="Business Account">
                    Business Account (Volume Orders)
                  </option>
                </select>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className={`w-full ${theme.ctaGradient} font-bold py-3 rounded-xl shadow-lg flex items-center justify-center gap-2 transition hover:scale-[1.01] disabled:opacity-60`}
              >
                <UserPlus className="w-4 h-4" />
                <span>{authLoading ? 'Saving details...' : 'Register Account'}</span>
              </button>

              <button
                type="button"
                onClick={() => switchTab('login')}
                className={`w-full text-xs font-semibold ${theme.textSecondary} hover:underline py-1`}
              >
                Already registered? Back to Sign In
              </button>
            </form>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className={`${theme.subSurface} p-4 rounded-2xl space-y-2`}>
                <div
                  className={`text-[11px] font-mono ${theme.textMuted} uppercase`}
                >
                  Account Session ID (
                  {isFirebaseConfigured ? 'Firebase' : 'Local Storage'})
                </div>
                <div
                  className={`font-mono text-xs ${theme.accentText} break-all ${theme.cardSurface} p-2.5 rounded-xl`}
                >
                  {user?.uid || 'Initializing...'}
                </div>
                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className={theme.textMuted}>Account Role</span>
                  <span
                    className={`font-bold ${
                      isAdmin ? 'text-[#EAB308]' : theme.textPrimary
                    }`}
                  >
                    {isAdmin
                      ? 'Administrator'
                      : userRole === 'user'
                      ? 'Customer'
                      : 'Guest'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    setOrdersOpen(true);
                  }}
                  className={`${theme.subSurface} p-3 rounded-2xl text-left hover:opacity-90 transition`}
                >
                  <Package className={`w-4 h-4 ${theme.accentText} mb-1`} />
                  <div className={`text-xs font-bold ${theme.textPrimary}`}>
                    {isAdmin ? adminOrders.length : orders.length} Orders
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    setWishlistOpen(true);
                  }}
                  className={`${theme.subSurface} p-3 rounded-2xl text-left hover:opacity-90 transition`}
                >
                  <Heart className="w-4 h-4 text-pink-500 mb-1" />
                  <div className={`text-xs font-bold ${theme.textPrimary}`}>
                    {wishlist.length} Wishlist
                  </div>
                </button>
              </div>

              {isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setAccountOpen(false);
                    openAdminStudio();
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#D4AF37]/20 text-[#EAB308] border border-[#D4AF37]/40 text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Open Inventory Manager</span>
                </button>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-3.5">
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
                  className={`w-full ${theme.ctaGradient} font-bold py-3 rounded-xl shadow-lg`}
                >
                  Save Profile
                </button>
              </form>

              {isRegisteredUser && (
                <button
                  type="button"
                  onClick={() => navigate('/profile')}
                  className={`w-full py-2.5 px-3 rounded-xl ${theme.subSurface} ${theme.textPrimary} text-xs font-bold flex items-center justify-center gap-1.5`}
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  <span>Open Full Profile Page</span>
                </button>
              )}
            </div>
          )}
        </div>

        <div className={`text-[11px] ${theme.textMuted} text-center pt-4`}>
          Your cart items, wishlist, reviews, and orders are saved
          automatically.
        </div>
      </div>
    </div>
  );
}
