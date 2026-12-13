import React, { useState } from 'react';
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CreditCard,
  CheckCircle2
} from 'lucide-react';
import Navbar from '../components/Navbar';

export default function LoginPage({
  pendingTier,
  onAuthSuccess,
  onNavigate,
  onScrollSection,
  onStartApply
}) {
  const [authMode, setAuthMode] = useState('signup'); // 'signin' or 'signup'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (authMode === 'signup' && !fullName.trim()) {
      setError('Please enter your full name to create your account.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Please enter a password (at least 4 characters).');
      return;
    }

    const resolvedName =
      authMode === 'signup'
        ? fullName.trim()
        : email
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());

    onAuthSuccess({
      applicantName: resolvedName || 'Kaushik Sannidi',
      email: email.trim()
    });
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-[#03091e] text-white"
      style={{
        background:
          'radial-gradient(circle at 75% 35%, rgba(29, 92, 235, 0.28) 0%, #03091e 75%)'
      }}
    >
      <Navbar
        activeItem="Home"
        onNavigate={onNavigate}
        onScrollSection={onScrollSection}
        onStartApply={onStartApply}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Benefits Panel */}
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-sky-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Member Banking Portal
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
            One Account for{' '}
            <span className="bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
              Instant Credit & Card Control
            </span>
          </h1>

          <p className="text-blue-100/75 text-base leading-relaxed max-w-md">
            Sign in or create your free CreditCard Pro member account to unlock your personal banking hub, check eligibility, and apply for your virtual card.
          </p>

          {pendingTier && (
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-blue-500/20 border border-sky-400/35 text-sm text-sky-200">
              <CreditCard className="w-4 h-4 text-sky-300" />
              Selected Plan: <strong className="text-white">{pendingTier} TIER</strong>
            </div>
          )}

          <div className="space-y-3 pt-2 text-sm text-blue-100/85">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Instant virtual card application & automated underwriting</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>BCrypt-secured 4-digit PIN activation & freeze controls</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Pre-qualification calculator, rewards hub & statements</span>
            </div>
          </div>
        </div>

        {/* Right Sign In / Sign Up Glass Form */}
        <div className="lg:col-span-6">
          <div className="w-full max-w-md mx-auto rounded-3xl bg-gradient-to-b from-[#0c1d4d]/90 to-[#06102e]/95 border border-blue-400/25 p-8 shadow-[0_20px_50px_rgba(2,8,28,0.85)] backdrop-blur-xl">
            {/* Mode Toggle Tabs */}
            <div className="grid grid-cols-2 p-1 rounded-2xl bg-[#040b24] border border-blue-400/20 mb-6">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setError('');
                }}
                className={`py-2.5 rounded-xl text-sm font-bold transition ${
                  authMode === 'signup'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-blue-200/70 hover:text-white'
                }`}
              >
                Create Account
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signin');
                  setError('');
                }}
                className={`py-2.5 rounded-xl text-sm font-bold transition ${
                  authMode === 'signin'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-blue-200/70 hover:text-white'
                }`}
              >
                Sign In
              </button>
            </div>

            <h2 className="text-2xl font-extrabold text-white">
              {authMode === 'signup' ? 'Create Your Account' : 'Welcome Back'}
            </h2>
            <p className="text-blue-200/70 text-sm mt-1">
              {authMode === 'signup'
                ? 'Register in seconds to access your personal banking dashboard'
                : 'Sign in to access your CreditCard Pro member portal'}
            </p>

            {error && (
              <div className="mt-4 p-3 rounded-xl bg-rose-500/15 border border-rose-400/35 text-rose-200 text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {authMode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-blue-200 mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-blue-300/60 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      placeholder="Kaushik Sannidi"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#040b24] border border-blue-400/25 text-white placeholder-blue-300/35 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-blue-200 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-blue-300/60 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    placeholder="kaushik@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#040b24] border border-blue-400/25 text-white placeholder-blue-300/35 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-blue-200 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-blue-300/60 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#040b24] border border-blue-400/25 text-white placeholder-blue-300/35 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(37,99,235,0.55)] transition"
              >
                {authMode === 'signup' ? 'Create Account & Enter Portal' : 'Sign In to Portal'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-blue-400/15 flex items-center justify-center gap-2 text-xs text-blue-200/60">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>256-bit TLS & BCrypt PIN Protection</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}