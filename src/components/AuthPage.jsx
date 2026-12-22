import React, { useState, useEffect } from 'react';
import {
  LogIn,
  UserPlus,
  Mail,
  Lock,
  User,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  Sliders,
  LogOut
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const getModeFromPath = (path) => {
  return path === '/register' ? 'register' : 'login';
};

export default function AuthPage() {
  const {
    currentPath,
    theme,
    navigate,
    handleLogin,
    handleRegister,
    handleLogout,
    openAdminStudio,
    isRegisteredUser,
    isAdmin,
    profileName,
    profileEmail,
    pendingAuthEmail,
    setPendingAuthEmail,
    authLoading,
    authError,
    setAuthError
  } = useStore();

  const [mode, setMode] = useState(() => getModeFromPath(currentPath));

  // Single Sign In form (handles both User and Admin login)
  const [loginEmail, setLoginEmail] = useState(pendingAuthEmail || '');
  const [loginPassword, setLoginPassword] = useState('');

  // Registration form (opened automatically when login email is not registered)
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState(pendingAuthEmail || '');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regTier, setRegTier] = useState('Standard Member');

  const [localError, setLocalError] = useState('');

  useEffect(() => {
    setMode(getModeFromPath(currentPath));
    setLocalError('');
  }, [currentPath]);

  useEffect(() => {
    if (pendingAuthEmail) {
      setLoginEmail(pendingAuthEmail);
      setRegEmail(pendingAuthEmail);
    }
  }, [pendingAuthEmail]);

  const onSignInSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    if (!loginEmail.trim() || !loginPassword) return;
    await handleLogin({ email: loginEmail, password: loginPassword });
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
    const ok = await handleRegister({
      name: regName,
      email: regEmail,
      password: regPassword,
      tier: regTier
    });
    if (ok) {
      setRegName('');
      setRegPassword('');
      setRegConfirmPassword('');
      setLoginPassword('');
    }
  };

  const activeError = localError || authError;

  return (
    <section className="relative z-10 py-10 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <button
          type="button"
          onClick={() => navigate('/')}
          className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider ${theme.textSecondary} hover:opacity-80 mb-6`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Store</span>
        </button>

        <div className={`${theme.panelSurface} rounded-3xl p-6 sm:p-8 space-y-6`}>
          <div className="flex items-center gap-3">
            <div
              className={`w-11 h-11 rounded-2xl ${theme.ctaGradient} flex items-center justify-center shadow-md shrink-0`}
            >
              {mode === 'register' ? (
                <UserPlus className="w-5 h-5" />
              ) : (
                <LogIn className="w-5 h-5" />
              )}
            </div>
            <div>
              <span
                className={`text-[10px] font-mono uppercase tracking-widest font-bold block ${theme.accentText}`}
              >
                {mode === 'register' ? 'Complete Registration' : 'User & Admin Access'}
              </span>
              <h1 className={`font-display text-2xl font-bold ${theme.textPrimary}`}>
                {mode === 'register' ? 'Register Account' : 'Sign In'}
              </h1>
              <p className={`text-xs ${theme.textSecondary} mt-0.5`}>
                {mode === 'register'
                  ? 'Account not found. Save your details below, then sign in.'
                  : 'Sign in with your user or admin email and password.'}
              </p>
            </div>
          </div>

          <div className={`grid grid-cols-2 gap-1.5 p-1 rounded-2xl ${theme.subSurface}`}>
            <button
              type="button"
              onClick={() => {
                setAuthError('');
                setLocalError('');
                navigate('/login');
              }}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                mode === 'login'
                  ? theme.accentBg
                  : `${theme.textSecondary} hover:opacity-85`
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthError('');
                setLocalError('');
                navigate('/register');
              }}
              className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                mode === 'register'
                  ? theme.accentBg
                  : `${theme.textSecondary} hover:opacity-85`
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Register</span>
            </button>
          </div>

          {(isRegisteredUser || isAdmin) && (
            <div
              className={`p-3.5 rounded-2xl ${theme.subSurface} flex items-center justify-between gap-3`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-500">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    Signed in as {profileName || (isAdmin ? 'Admin' : 'Customer')}
                  </span>
                </div>
                <p className={`text-[11px] ${theme.textMuted} truncate mt-0.5`}>
                  {profileEmail}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {isAdmin ? (
                  <button
                    type="button"
                    onClick={openAdminStudio}
                    className="px-2.5 py-1.5 rounded-lg bg-[#D4AF37]/20 text-[#EAB308] text-[11px] font-bold flex items-center gap-1"
                  >
                    <Sliders className="w-3 h-3" />
                    <span>Inventory</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate('/profile')}
                    className={`px-2.5 py-1.5 rounded-lg ${theme.accentSoft} text-[11px] font-bold`}
                  >
                    Profile
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`p-1.5 rounded-lg ${theme.cardSurface} text-pink-500`}
                  title="Sign Out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {activeError && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{activeError}</span>
            </div>
          )}

          {mode === 'login' ? (
            <div className="space-y-4">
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
                  className={`w-full ${theme.ctaGradient} font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 transition hover:scale-[1.01] disabled:opacity-60`}
                >
                  <LogIn className="w-4 h-4" />
                  <span>{authLoading ? 'Checking credentials...' : 'Sign In'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAuthError('');
                    setLocalError('');
                    navigate('/register');
                  }}
                  className={`w-full text-xs font-semibold ${theme.accentText} hover:underline py-1`}
                >
                  New customer? Register your details
                </button>
              </form>
            </div>
          ) : (
            <form onSubmit={onRegisterSubmit} className="space-y-4">
              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1.5`}>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Min 6 chars"
                      className={`w-full ${theme.inputSurface} rounded-xl pl-10 pr-3.5 py-2.5 text-sm outline-none`}
                    />
                  </div>
                </div>
                <div>
                  <label className={`block text-xs ${theme.textMuted} mb-1.5`}>
                    Confirm
                  </label>
                  <div className="relative">
                    <Lock
                      className={`w-4 h-4 ${theme.textMuted} absolute left-3.5 top-3`}
                    />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className={`w-full ${theme.inputSurface} rounded-xl pl-10 pr-3.5 py-2.5 text-sm outline-none`}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1.5`}>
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
                className={`w-full ${theme.ctaGradient} font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 transition hover:scale-[1.01] disabled:opacity-60`}
              >
                <UserPlus className="w-4 h-4" />
                <span>{authLoading ? 'Saving details...' : 'Save & Go to Sign In'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthError('');
                  setLocalError('');
                  navigate('/login');
                }}
                className={`w-full text-xs font-semibold ${theme.textSecondary} hover:underline py-1`}
              >
                Already registered? Back to Sign In
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
