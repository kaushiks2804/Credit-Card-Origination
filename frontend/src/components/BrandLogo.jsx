import React from 'react';
import { CreditCard } from 'lucide-react';

export default function BrandLogo({ light = true }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 shadow-md shadow-blue-900/30">
        <CreditCard className="w-5 h-5 text-white" />
      </div>
      <span className={`text-xl font-bold tracking-tight ${light ? 'text-white' : 'text-slate-900'}`}>
        CreditCard <span className="font-semibold text-blue-300">Pro</span>
      </span>
    </div>
  );
}