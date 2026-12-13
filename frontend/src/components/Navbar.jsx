import React from 'react';
import { ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Navbar({
  activeItem = 'Home',
  showAvatar = false,
  initials = 'SK',
  hasApprovedCard = false,
  onNavigate,
  onScrollSection,
  onStartApply
}) {
  const navLinks = [
    { label: 'Home', action: () => onNavigate('landing') },
    { label: 'About', action: () => onScrollSection('about') },
    { label: 'Features', action: () => onScrollSection('features') },
    { label: 'How It Works', action: () => onScrollSection('how-it-works') },
    { label: 'Contact', action: () => onScrollSection('contact') }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#040b24]/90 backdrop-blur-xl border-b border-blue-400/15">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button
          onClick={() => {
            onNavigate('landing');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-left focus:outline-none"
        >
          <BrandLogo light />
        </button>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((item) => {
            const isActive = activeItem === item.label;
            return (
              <button
                key={item.label}
                onClick={item.action}
                className={`relative py-2 transition-colors ${
                  isActive ? 'text-white font-semibold' : 'text-blue-200/75 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400 rounded-full shadow-[0_0_8px_#60a5fa]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {showAvatar ? (
            <button
              onClick={() => hasApprovedCard && onNavigate('dashboard')}
              title="Cardholder Dashboard"
              className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-400/40 text-white font-bold text-sm flex items-center justify-center hover:bg-blue-500/30 transition"
            >
              {initials}
            </button>
          ) : (
            <>
              <button
                onClick={() => onNavigate(hasApprovedCard ? 'dashboard' : 'login')}
                className="px-4 py-2 text-sm font-medium text-blue-200 hover:text-white transition"
              >
                {hasApprovedCard ? 'Dashboard' : 'Login'}
              </button>
              <button
                onClick={() => onStartApply()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-600 text-white font-semibold text-sm shadow-[0_0_22px_rgba(37,99,235,0.55)] transition-all"
              >
                Apply Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}