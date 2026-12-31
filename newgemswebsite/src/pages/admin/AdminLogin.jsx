import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Lock,
  User,
  Eye,
  EyeOff,
  ShieldAlert,
  ArrowRight,
  KeyRound,
  RefreshCw
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

const generateCaptcha = () => String(Math.floor(100000 + Math.random() * 900000));

export const AdminLogin = () => {
  const { adminLogin, isAdminAuthenticated, authLoading, adminLogout, data } = useSchool();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [captcha, setCaptcha] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState('');

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (submitting || authLoading) return;
    setError('');

    if (!/^\d{6}$/.test(captchaInput)) {
      setError(captchaInput ? 'CAPTCHA must contain exactly six digits.' : 'Please enter the six-digit CAPTCHA code.');
      refreshCaptcha();
      return;
    }

    if (captchaInput !== captcha) {
      setError('CAPTCHA code is incorrect. A new code has been generated.');
      refreshCaptcha();
      return;
    }

    setSubmitting(true);
    try {
      const res = await adminLogin(email, password);
      if (res.success) {
        setPassword('');
        navigate('/admin', { replace: true });
      } else {
        setError(res.error || 'Authentication failed. Please verify credentials.');
        refreshCaptcha();
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Session Active</h2>
          <p className="text-xs text-slate-600">
            You are currently logged in as Administrator for Gowtham English Medium High School.
          </p>
          <div className="flex flex-col gap-3">
            <Link
              to="/admin"
              className="w-full py-3 px-4 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs shadow transition"
            >
              Go to Dashboard
            </Link>
            <button
              onClick={adminLogout}
              className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition"
            >
              Logout Session
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-sky-950 to-slate-900 flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-md w-full space-y-6">
        {/* Top Header */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-white p-1 mx-auto shadow-2xl border-2 border-amber-400">
            <img
              src={data.settings.logo || '/logo.jpg'}
              alt="School Logo"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Admin Portal Login
          </h1>
          <p className="text-xs text-slate-400 font-medium">
            Gowtham English Medium High School • Mylavaram
          </p>
        </div>

        {/* Card Form */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl border border-white/10 space-y-6">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-bold text-slate-700 mb-1">
                Admin Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter admin email"
                  className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium"
                />
              </div>
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-bold text-slate-700 mb-1">
                Password
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full pl-10 pr-10 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1" htmlFor="admin-captcha">
                CAPTCHA
              </label>
              <div className="flex items-center gap-3 mb-2">
                <div
                  aria-label={`CAPTCHA code: ${captcha.split('').join(' ')}`}
                  className="relative flex-1 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-center"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-40"
                    style={{
                      backgroundImage: 'repeating-linear-gradient(165deg, transparent 0, transparent 8px, #94a3b8 9px, transparent 10px)',
                    }}
                  />
                  <span className="relative select-none font-mono text-lg font-black tracking-[0.45em] text-slate-800">
                    {captcha}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={refreshCaptcha}
                  aria-label="Generate a new CAPTCHA code"
                  className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 hover:text-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
              <input
                id="admin-captcha"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                required
                pattern="[0-9]{6}"
                maxLength={6}
                value={captchaInput}
                onInvalid={(e) => {
                  e.preventDefault();
                  setError(e.currentTarget.validity.valueMissing
                    ? 'Please enter the six-digit CAPTCHA code.'
                    : 'CAPTCHA must contain exactly six digits.');
                  refreshCaptcha();
                }}
                onChange={(e) => {
                  setCaptchaInput(e.target.value.replace(/\D/g, '').slice(0, 6));
                  setError('');
                }}
                placeholder="Enter the six-digit code"
                className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium tracking-widest"
              />
            </div>

            <button
              type="submit"
              disabled={submitting || authLoading}
              className="w-full py-3.5 px-4 bg-slate-900 hover:bg-sky-600 text-white font-black text-xs rounded-xl shadow-lg transition flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>{submitting ? 'Signing in…' : authLoading ? 'Checking session…' : 'Sign In to Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-2 text-center">
            <Link
              to="/"
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition"
            >
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
