import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Check,
  AlertCircle,
  User,
  Mail,
  IdCard,
  IndianRupee,
  Gauge,
  ShieldCheck,
  Sparkles,
  CreditCard
} from 'lucide-react';
import Navbar from '../components/Navbar';
import VirtualCardVisual from '../components/VirtualCardVisual';

export default function ApplyPage({
  form,
  setForm,
  initials,
  hasApprovedCard,
  loading,
  errorMsg,
  setErrorMsg,
  onSubmitApplication,
  onNavigate,
  onScrollSection,
  onStartApply
}) {
  const [step, setStep] = useState(1);

  const predictedTier = Number(form.annualIncome) >= 80000 ? 'PREMIUM' : 'STANDARD';
  const predictedLimit = Number(form.annualIncome) >= 80000 ? '₹10,000' : '₹3,000';

  const handleNextStep = () => {
    setErrorMsg('');
    if (step === 1) {
      if (!form.applicantName.trim() || !form.email.trim() || !form.nationalId.trim()) {
        setErrorMsg('Please fill in Full Name, Email Address, and National ID.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        setErrorMsg('Please enter a valid email address.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      const income = Number(form.annualIncome);
      const score = Number(form.creditScore);
      if (!income || income <= 0) {
        setErrorMsg('Annual income must be greater than 0.');
        return;
      }
      if (!score || score < 300 || score > 850) {
        setErrorMsg('Credit score must be between 300 and 850.');
        return;
      }
      setStep(3);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col text-slate-900"
      style={{
        background:
          'radial-gradient(circle at 85% 15%, rgba(56, 189, 248, 0.24) 0%, transparent 45%), linear-gradient(135deg, #dceafe 0%, #eaf2ff 55%, #d9e8ff 100%)'
      }}
    >
      <Navbar
        activeItem="Home"
        showAvatar
        initials={initials}
        hasApprovedCard={hasApprovedCard}
        onNavigate={onNavigate}
        onScrollSection={onScrollSection}
        onStartApply={onStartApply}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-9">
        {/* Top Header Row */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Instant Digital Underwriting
            </span>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
              Credit Card Application
            </h1>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white border border-blue-200 text-slate-700 text-xs font-semibold shadow-sm transition"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-blue-600" />
            Back to Member Hub
          </button>
        </div>

        {/* Split Light-Blue + Soft Pastel-Sky Card Container */}
        <div className="rounded-3xl bg-[#f1f6ff] border border-blue-200/90 shadow-[0_20px_50px_rgba(37,99,235,0.12)] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* Left Vibrant Light-Blue Stepper & Live Card Preview */}
          <div className="lg:col-span-5 bg-gradient-to-b from-blue-600 via-blue-500 to-sky-500 text-white p-7 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {[
                { num: 1, title: 'Personal Details', sub: 'Identity & contact verification' },
                { num: 2, title: 'Financial Information', sub: 'Annual income & credit score' },
                { num: 3, title: 'Review & Submit', sub: 'Confirm & run instant decision' }
              ].map((item, idx) => {
                const isCurrent = step === item.num;
                const isDone = step > item.num;
                return (
                  <div key={item.num} className="relative flex items-start gap-4">
                    {idx < 2 && (
                      <div
                        className={`absolute left-4 top-9 w-0.5 h-8 ${
                          isDone ? 'bg-white' : 'bg-white/30'
                        }`}
                      />
                    )}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 transition ${
                        isDone
                          ? 'bg-emerald-400 text-slate-950 shadow-md'
                          : isCurrent
                          ? 'bg-white text-blue-600 shadow-md'
                          : 'bg-white/20 border border-white/35 text-white/85'
                      }`}
                    >
                      {isDone ? <Check className="w-4 h-4 stroke-[2.75]" /> : item.num}
                    </div>
                    <div>
                      <p
                        className={`text-sm font-bold ${
                          isCurrent || isDone ? 'text-white' : 'text-blue-100/80'
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="text-xs text-blue-100/85 mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Virtual Card Preview */}
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-white/95">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <CreditCard className="w-3.5 h-3.5 text-amber-200" />
                  Live Card Preview
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 border border-white/35 text-white font-bold">
                  Est. {predictedLimit}
                </span>
              </div>

              <div className="transform scale-[0.96] origin-center">
                <VirtualCardVisual
                  cardNumber="4532 •••• •••• 3456"
                  expiry="12/28"
                  tier={predictedTier}
                  holderName={form.applicantName || 'YOUR NAME'}
                />
              </div>

              <div className="rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 p-4 text-xs text-white space-y-1.5">
                <p className="font-bold text-white">Eligibility Rules</p>
                <p>
                  • Score ≥ 600 & Income ≥ ₹80,000 →{' '}
                  <span className="text-amber-200 font-extrabold">PREMIUM (₹10,000)</span>
                </p>
                <p>
                  • Score ≥ 600 & Income ≥ ₹20,000 →{' '}
                  <span className="text-sky-100 font-extrabold">STANDARD (₹3,000)</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Soft Pastel-Sky Form Fields Area (No Stark White) */}
          <div className="lg:col-span-7 bg-gradient-to-br from-[#eef5ff] via-[#f4f8ff] to-[#e6f0ff] p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  Step {step} of 3
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 font-medium bg-white/75 px-3 py-1 rounded-full border border-blue-200/70">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  256-bit Encrypted
                </span>
              </div>

              <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                {step === 1 && 'Personal & Identity Details'}
                {step === 2 && 'Financial & Credit Profile'}
                {step === 3 && 'Review & Confirm Application'}
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                {step === 1 && 'Verify your legal name, email, and government National ID.'}
                {step === 2 && 'Enter your annual income and credit bureau score (300–850).'}
                {step === 3 && 'Confirm your details below for an instant automated decision.'}
              </p>

              {errorMsg && (
                <div className="mt-5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* STEP 1 FIELDS */}
              {step === 1 && (
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-blue-500 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        placeholder="Kaushik Sannidi"
                        value={form.applicantName}
                        onChange={(e) => setForm({ ...form, applicantName: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/90 border border-blue-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white shadow-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-blue-500 absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        placeholder="kaushik@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/90 border border-blue-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      National ID (Unique Identifier) <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <IdCard className="w-4 h-4 text-blue-500 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        placeholder="AB123456"
                        value={form.nationalId}
                        onChange={(e) => setForm({ ...form, nationalId: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/90 border border-blue-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white shadow-sm"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2 FIELDS */}
              {step === 2 && (
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Annual Income (INR) <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <IndianRupee className="w-4 h-4 text-blue-500 absolute left-3.5 top-3.5" />
                      <input
                        type="number"
                        placeholder="85000"
                        value={form.annualIncome}
                        onChange={(e) => setForm({ ...form, annualIncome: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/90 border border-blue-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white shadow-sm"
                      />
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1.5">
                      ₹80,000+ qualifies for Premium Tier (₹10,000 limit)
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2">
                      Credit Score (300–850) <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Gauge className="w-4 h-4 text-blue-500 absolute left-3.5 top-3.5" />
                      <input
                        type="number"
                        min="300"
                        max="850"
                        placeholder="750"
                        value={form.creditScore}
                        onChange={(e) => setForm({ ...form, creditScore: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/90 border border-blue-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white shadow-sm"
                      />
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1.5">
                      Minimum 600 required for automated approval
                    </p>
                  </div>
                </div>
              )}

              {/* STEP 3 SUMMARY */}
              {step === 3 && (
                <div className="mt-7 rounded-2xl bg-white/85 border border-blue-200 p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm shadow-sm">
                  <div>
                    <span className="text-xs text-slate-500 block">Applicant Name</span>
                    <span className="font-bold text-slate-900">{form.applicantName}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Email Address</span>
                    <span className="font-bold text-slate-900">{form.email}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">National ID</span>
                    <span className="font-bold text-slate-900">{form.nationalId}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Annual Income</span>
                    <span className="font-bold text-slate-900">
                      ₹{Number(form.annualIncome).toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Credit Score</span>
                    <span className="font-bold text-slate-900">{form.creditScore}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Projected Tier</span>
                    <span className="font-bold text-blue-600">
                      {predictedTier} ({predictedLimit})
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Action Buttons */}
            <div className="mt-10 pt-5 border-t border-blue-200/80 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setStep(step - 1);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-blue-50 border border-blue-200 text-slate-700 text-sm font-semibold shadow-sm transition"
                >
                  <ArrowLeft className="w-4 h-4 text-blue-600" />
                  Previous
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-500 text-white text-sm font-semibold shadow-md shadow-blue-500/25 transition"
                >
                  Next Step
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={loading}
                  onClick={onSubmitApplication}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-500 text-white text-sm font-bold shadow-md shadow-emerald-500/25 transition disabled:opacity-60"
                >
                  {loading ? 'Evaluating Eligibility...' : 'Submit Application'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}