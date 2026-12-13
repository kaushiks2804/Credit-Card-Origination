import React, { useState } from 'react';
import { Lock, X, ShieldCheck, Eye, EyeOff } from 'lucide-react';

export default function PinModal({
  pinInput,
  setPinInput,
  pinError,
  pinLoading,
  onClose,
  onSubmit
}) {
  const [showPin, setShowPin] = useState(true);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-gradient-to-b from-[#f4f8ff] to-[#e8f1ff] border border-blue-200 shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-sky-500 text-white px-7 py-5 flex items-start justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white/20 border border-white/35 text-white flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white">Set 4-Digit Card PIN</h3>
              <p className="text-xs text-blue-100">Activates your virtual card immediately</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-7 space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold text-slate-700">
                Enter 4-Digit Numeric PIN
              </label>
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600"
              >
                {showPin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showPin ? 'Hide PIN' : 'Show PIN'}
              </button>
            </div>

            <input
              type={showPin ? 'text' : 'password'}
              inputMode="numeric"
              maxLength={4}
              autoFocus
              placeholder="1234"
              value={pinInput}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  onSubmit();
                }
              }}
              onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
              style={{ color: '#0f172a', WebkitTextFillColor: '#0f172a' }}
              className="w-full text-center tracking-[0.65em] text-2xl font-extrabold py-4 rounded-2xl bg-white border-2 border-blue-400 text-slate-900 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {pinError && (
              <p className="text-xs text-rose-600 font-semibold mt-2">{pinError}</p>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-600 bg-white/85 border border-blue-200/80 px-3.5 py-2.5 rounded-xl">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Your PIN is hashed with BCrypt before saving to PostgreSQL.</span>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full bg-white hover:bg-blue-50 border border-blue-200 text-sm font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={pinLoading}
              onClick={() => onSubmit()}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-500 text-white text-sm font-semibold shadow-md disabled:opacity-60"
            >
              {pinLoading ? 'Activating...' : 'Activate Card'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}