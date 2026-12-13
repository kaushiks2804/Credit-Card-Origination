import React from 'react';
import { CreditCard, Wifi } from 'lucide-react';

export default function VirtualCardVisual({
  cardNumber = '1234 5678 9012 3456',
  expiry = '12/28',
  tier = 'PREMIUM',
  holderName = '',
  tilted = false,
  frozen = false
}) {
  return (
    <div
      className={`relative w-full max-w-[410px] aspect-[1.586/1] rounded-2xl p-6 sm:p-7 text-white overflow-hidden select-none transition-all duration-500 ${
        tilted
          ? 'shadow-[0_25px_60px_-15px_rgba(37,99,235,0.65)] hover:scale-[1.02]'
          : 'shadow-[0_20px_45px_-15px_rgba(15,23,42,0.45)]'
      } ${frozen ? 'grayscale opacity-85' : ''}`}
      style={{
        background: 'linear-gradient(135deg, #0b2466 0%, #07153b 52%, #0e3386 100%)'
      }}
    >
      <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-blue-500/25 blur-2xl" />
      <div className="pointer-events-none absolute -left-10 -bottom-16 w-64 h-64 rounded-full bg-indigo-400/20 blur-2xl" />
      <div className="pointer-events-none absolute inset-0 border border-white/15 rounded-2xl" />

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-500/30 border border-blue-300/30 flex items-center justify-center">
            <CreditCard className="w-4 h-4 text-blue-200" />
          </div>
          <span className="font-semibold text-sm sm:text-base tracking-tight text-white/95">
            CreditCard Pro
          </span>
        </div>

        {tier && (
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase ${
              tier === 'PREMIUM'
                ? 'bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 text-slate-950 shadow-sm'
                : 'bg-white/15 text-blue-100 border border-white/20'
            }`}
          >
            {frozen ? 'FROZEN' : tier}
          </span>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between mt-6 sm:mt-7">
        <div className="w-11 h-8 rounded-md bg-gradient-to-br from-amber-200 via-yellow-400 to-amber-600 border border-amber-100/50 p-1.5 grid grid-cols-3 gap-0.5 shadow-inner">
          <div className="border-r border-b border-amber-800/40" />
          <div className="border-b border-amber-800/40" />
          <div className="border-l border-b border-amber-800/40" />
          <div className="border-r border-amber-800/40" />
          <div />
          <div className="border-l border-amber-800/40" />
        </div>
        <Wifi className="w-6 h-6 text-white/75 rotate-90" />
      </div>

      <div className="relative z-10 mt-5 sm:mt-6 font-mono text-lg sm:text-[22px] tracking-[0.16em] text-white/95 font-medium">
        {cardNumber}
      </div>

      <div className="relative z-10 flex items-end justify-between mt-4 sm:mt-5">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-blue-200/70">Valid Thru</p>
          <p className="font-mono text-sm font-medium tracking-wider">{expiry}</p>
          {holderName && (
            <p className="text-xs uppercase tracking-wider text-blue-100/80 mt-0.5 truncate max-w-[190px]">
              {holderName}
            </p>
          )}
        </div>
        <span className="text-xl sm:text-2xl font-black italic tracking-wider text-white">
          VISA
        </span>
      </div>
    </div>
  );
}