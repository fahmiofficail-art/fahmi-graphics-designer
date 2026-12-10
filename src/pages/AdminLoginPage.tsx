import React, { useEffect, useState } from 'react';
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';

export function AdminLoginPage() {
  const { navigate, adminToken, setAdminSession, settings } = useApp();

  const [checking, setChecking] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);

  // Shared / Login state
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');

  // First-run setup state
  const [displayName, setDisplayName] = useState('FAHMI GRAPHICS Admin');
  const [email, setEmail] = useState('aadilfahmi003ads@gmail.com');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (adminToken) {
      navigate('/admin');
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/admin/auth/status');
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled) {
          setNeedsSetup(Boolean(data.needsSetup));
        }
      } catch {
        // ignore
      } finally {
        if (!cancelled) setChecking(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [adminToken, navigate]);

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (password.length < 8) {
      setErrorMsg('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/auth/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, displayName, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not complete setup.');
        return;
      }
      setAdminSession(data.token, data.admin);
      navigate('/admin');
    } catch {
      setErrorMsg('Network error during setup.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Invalid credentials.');
        return;
      }
      setAdminSession(data.token, data.admin);
      navigate('/admin');
    } catch {
      setErrorMsg('Network error during login.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[82vh] bg-[#FAF8F4] flex items-center justify-center px-4 py-12" dir="ltr">
      <div className="w-full max-w-md rounded-2xl bg-white border border-[#E5DFD3] shadow-sm p-8 space-y-6">
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] hover:text-[#064E3B]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Website</span>
          </button>

          <div className="flex items-center gap-2.5 pt-2">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#064E3B] text-[#E2C07D]">
              {needsSetup ? <ShieldCheck className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
            </span>
            <div>
              <h1 className="font-display text-2xl font-bold text-[#064E3B]">
                {needsSetup ? 'First-Run Admin Setup' : 'Admin Dashboard Login'}
              </h1>
              <p className="text-xs text-[#6B7280]">
                {settings?.business?.name || 'FAHMI GRAPHICS & DESIGNER'}
              </p>
            </div>
          </div>
        </div>

        {checking ? (
          <div className="py-8 text-center text-sm text-[#6B7280]">Checking security status...</div>
        ) : needsSetup ? (
          <form onSubmit={handleSetup} className="space-y-4">
            <div className="p-3.5 rounded-lg bg-[#064E3B]/5 border border-[#064E3B]/20 text-xs text-[#064E3B] leading-relaxed">
              No administrator account has been claimed yet. Create your primary administrator password below to secure the dashboard.
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1">Display Name</label>
              <input
                type="text"
                required
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1">
                Password (min. 8 characters)
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-lg bg-[#064E3B] hover:bg-[#047857] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
            >
              {submitting ? 'Securing Account...' : 'Create Admin Account & Enter'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1">
                Username or Email
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] text-sm focus:outline-none focus:border-[#047857]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#064E3B] hover:bg-[#047857] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
            >
              <KeyRound className="w-4 h-4" />
              <span>{submitting ? 'Signing In...' : 'Sign In to Dashboard'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
