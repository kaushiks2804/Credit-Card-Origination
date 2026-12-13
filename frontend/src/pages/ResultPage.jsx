import React from 'react';
import {
  Check,
  X,
  ArrowRight,
  CreditCard,
  Sparkles,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import Navbar from '../components/Navbar';
import PinModal from '../components/PinModal';
import VirtualCardVisual from '../components/VirtualCardVisual';

export default function ResultPage({
  applicationResult,
  initials,
  showPinModal,
  setShowPinModal,
  pinInput,
  setPinInput,
  pinError,
  setPinError,
  pinLoading,
  onActivatePin,
  onNavigate,
  onScrollSection,
  onStartApply
}) {
  const isApproved = applicationResult.status === 'APPROVED';

  return (
    <div
      className="min-h-screen flex flex-col text-slate-900"
      style={{
        background:
          'radial-gradient(circle at 85% 15%, rgba(96, 165, 250, 0.22) 0%, transparent 45%), linear-gradient(135deg, #e8f0fe 0%, #f4f7fe 55%, #e3ecfc 100%)'
      }}
    >
      <Navbar
        activeItem="Home"
        showAvatar
        initials={initials}
        hasApprovedCard={isApproved}
        onNavigate={onNavigate}
        onScrollSection={onScrollSection}
        onStartApply={onStartApply}
      />

      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12 flex items-center justify-center">
        {isApproved ? (
          <div className="w-full rounded-3xl bg-white border border-blue-200/80 p-8 sm:p-11 shadow-[0_24px_60px_rgba(15,35,95,0.12)] text-center relative overflow-hidden">
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                <Check className="w-8 h-8 stroke-[2.75]" />
              </div>

              <span className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                Application #{applicationResult.applicationId} Approved
              </span>

              <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900">
                Your Virtual Card Is Ready!
              </h1>
              <p className="mt-2 text-slate-500 text-sm sm:text-base max-w-lg mx-auto">
                Your automated underwriting passed. Activate your card with a 4-digit BCrypt-encrypted PIN to start using it immediately.
              </p>

              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center text-left">
                <div className="lg:col-span-6">
                  <VirtualCardVisual
                    cardNumber={applicationResult.fullDemoNumber}
                    expiry={applicationResult.expiryDate || '12/28'}
                    tier={applicationResult.cardTier}
                    holderName="APPROVED MEMBER"
                  />
                </div>

                <div className="lg:col-span-6 rounded-2xl bg-[#f8faff] border border-blue-200/80 p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-blue-100 pb-3">
                    <div className="flex items-center gap-2 text-blue-700 font-bold text-sm">
                      <CreditCard className="w-4 h-4" />
                      <span>Issued Card Credentials</span>
                    </div>
                    <span className="text-xs text-slate-400">ID #{applicationResult.cardId}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-xs text-slate-500 block">Allocated Tier</span>
                      <span className="font-extrabold text-blue-700 text-base">
                        {applicationResult.cardTier}
                      </span>
                    </div>

                    <div>
                      <span className="text-xs text-slate-500 block">Credit Limit</span>
                      <span className="font-extrabold text-emerald-600 text-base">
                        ₹{Number(applicationResult.creditLimit).toLocaleString()}
                      </span>
                    </div>

                    <div>
                      <span className="text-xs text-slate-500 block">Card Number</span>
                      <span className="font-mono font-bold text-slate-900">
                        {applicationResult.maskedCardNumber}
                      </span>
                    </div>

                    <div>
                      <span className="text-xs text-slate-500 block">Activation Status</span>
                      <span className="font-semibold text-amber-600">PIN Required</span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>PIN is hashed server-side using BCrypt before storage</span>
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setPinError('');
                    setShowPinModal(true);
                  }}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-600/25 transition"
                >
                  Set 4-Digit PIN & Activate
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="px-7 py-4 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm sm:text-base transition"
                >
                  Go to Member Hub
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full max-w-2xl rounded-3xl bg-white border border-rose-200 p-8 sm:p-11 shadow-[0_24px_60px_rgba(15,35,95,0.1)] text-center">
            <div className="w-16 h-16 rounded-full bg-rose-100 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto">
              <X className="w-8 h-8 stroke-[2.75]" />
            </div>

            <h1 className="mt-5 text-3xl font-extrabold text-slate-900">
              Application Not Approved
            </h1>
            <p className="mt-2 text-slate-500 text-sm">
              Application #{applicationResult.applicationId} did not meet our automated credit criteria.
            </p>

            <div className="mt-6 rounded-2xl bg-rose-50 border border-rose-200 p-5 text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-700 block mb-1">
                Underwriting Reason
              </span>
              <p className="text-sm text-rose-800 font-medium">
                {applicationResult.rejectionReason}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => onStartApply()}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-600 text-white font-semibold text-sm shadow-md transition"
              >
                <RotateCcw className="w-4 h-4" />
                Update Details & Reapply
              </button>

              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm transition"
              >
                Back to Member Hub
              </button>
            </div>
          </div>
        )}
      </main>

      {showPinModal && (
        <PinModal
          pinInput={pinInput}
          setPinInput={setPinInput}
          pinError={pinError}
          pinLoading={pinLoading}
          onClose={() => setShowPinModal(false)}
          onSubmit={onActivatePin}
        />
      )}
    </div>
  );
}