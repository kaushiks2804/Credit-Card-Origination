import React, { useState } from 'react';
import {
  ShieldCheck,
  Zap,
  Headphones,
  ArrowRight,
  Play,
  Star,
  FileText,
  Search,
  CreditCard,
  Lock,
  Check,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Globe,
  Code2,
  PlayCircle,
  Share2
} from 'lucide-react';
import Navbar from '../components/Navbar';
import BrandLogo from '../components/BrandLogo';
import VirtualCardVisual from '../components/VirtualCardVisual';

export default function LandingPage({
  hasApprovedCard,
  onNavigate,
  onScrollSection,
  onStartApply
}) {
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const whyChooseCards = [
    {
      icon: Zap,
      title: 'Instant Approval',
      desc: 'Get a decision in seconds with automated credit underwriting.'
    },
    {
      icon: ShieldCheck,
      title: 'Bank-Grade Security',
      desc: 'Your data and 4-digit PIN are protected with BCrypt encryption.'
    },
    {
      icon: Star,
      title: 'Premium Benefits',
      desc: 'Unlock exclusive welcome rewards, cashback & instant limits.'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      desc: "We're here to help you manage your virtual card, always."
    }
  ];

  const howItWorksSteps = [
    {
      num: '1',
      icon: FileText,
      title: 'Fill in Your Details',
      desc: 'Provide your personal and financial information.'
    },
    {
      num: '2',
      icon: Search,
      title: 'Eligibility Check',
      desc: 'We analyze your credit score & income.'
    },
    {
      num: '3',
      icon: CreditCard,
      title: 'Get Your Card',
      desc: 'Receive a virtual credit card instantly.'
    },
    {
      num: '4',
      icon: Lock,
      title: 'Activate Securely',
      desc: 'Set a 4-digit PIN to activate your card.'
    }
  ];

  const testimonials = [
    {
      quote:
        'The application process was super easy and I got my premium card within minutes. Highly recommended!',
      name: 'Rahul Sharma',
      role: 'Happy Customer',
      initials: 'RS'
    },
    {
      quote:
        'Setting my 4-digit PIN and accessing my virtual card number right from the dashboard felt completely seamless and secure.',
      name: 'Ananya Verma',
      role: 'Premium Cardholder',
      initials: 'AV'
    },
    {
      quote:
        'Zero branch visits, clear eligibility rules, and instant credit limit allocation. Best digital card onboarding experience.',
      name: 'Vikram Reddy',
      role: 'Verified User',
      initials: 'VR'
    }
  ];

  const activeTestimonial = testimonials[testimonialIdx];

  const handlePrevTestimonial = () => {
    setTestimonialIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setTestimonialIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fe] text-slate-900 selection:bg-blue-600 selection:text-white">
      <Navbar
        activeItem="Home"
        hasApprovedCard={hasApprovedCard}
        onNavigate={onNavigate}
        onScrollSection={onScrollSection}
        onStartApply={onStartApply}
      />

      {/* 1. DARK HERO SECTION */}
      <section
        className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-28 text-white"
        style={{
          background:
            'radial-gradient(circle at 75% 42%, rgba(29, 92, 235, 0.38) 0%, rgba(10, 27, 78, 0.65) 45%, #040c26 88%)'
        }}
      >
        <div className="pointer-events-none absolute -top-24 right-12 w-[540px] h-[540px] rounded-full bg-blue-500/20 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 w-[460px] h-[220px] rounded-full bg-cyan-500/10 blur-[100px]" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center relative z-10">
          {/* Left Copy & CTAs */}
          <div className="lg:col-span-6 space-y-7">
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold leading-[1.1] tracking-tight text-white">
              Your Dream Credit Card{' '}
              <span className="block bg-gradient-to-r from-sky-300 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                — Made Easy!
              </span>
            </h1>

            <p className="text-blue-100/80 text-lg sm:text-xl max-w-lg leading-relaxed">
              Apply online, get instant approval, and enjoy exclusive benefits.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                onClick={() => onStartApply()}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-600 text-white font-semibold text-base shadow-[0_0_28px_rgba(37,99,235,0.65)] transition-all"
              >
                Apply for Credit Card
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => onScrollSection('how-it-works')}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-blue-300/25 text-white font-semibold text-base backdrop-blur-md transition-all"
              >
                <span className="w-6 h-6 rounded-full bg-blue-500/35 border border-blue-300/40 flex items-center justify-center">
                  <Play className="w-3 h-3 fill-white text-white ml-0.5" />
                </span>
                Learn More
              </button>
            </div>

            {/* Inline 3-Badge Trust Bar */}
            <div className="pt-4 grid grid-cols-3 gap-4 max-w-lg border-t border-blue-400/15">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-sky-300 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-blue-100/90 leading-snug">
                  100% Secure & Encrypted
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-sky-300 shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-blue-100/90 leading-snug">
                  Instant Approval
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-sky-300 shrink-0">
                  <Headphones className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-blue-100/90 leading-snug">
                  24/7 Support
                </span>
              </div>
            </div>
          </div>

          {/* Right 3D Floating Card + Luminous Pedestal */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-[440px] flex flex-col items-center">
              <div className="pointer-events-none absolute inset-0 rounded-full bg-blue-500/25 blur-3xl scale-110" />

              <div className="relative z-10 w-full transform -rotate-6 hover:rotate-0 transition-transform duration-500">
                <VirtualCardVisual
                  cardNumber="1234 5678 9012 3456"
                  expiry="12/28"
                  tier="PREMIUM"
                  holderName="KAUSHIK"
                  tilted
                />
              </div>

              {/* Glowing Blue Pedestal Disc */}
              <div className="relative z-0 -mt-3 w-72 sm:w-80 flex flex-col items-center">
                <div className="w-full h-7 rounded-[100%] bg-gradient-to-r from-blue-900 via-sky-400/70 to-blue-900 border border-sky-300/60 shadow-[0_0_35px_rgba(56,189,248,0.65)]" />
                <div className="w-[92%] h-5 -mt-3 rounded-b-3xl bg-gradient-to-b from-[#0d2f7a] to-[#051236] border-x border-b border-blue-400/40 shadow-[0_18px_40px_rgba(37,99,235,0.6)]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LIGHT SECTION: WHY CHOOSE US */}
      <section
        id="about"
        className="relative py-24 overflow-hidden bg-gradient-to-b from-[#f4f7fe] via-[#eef3fc] to-[#f8faff]"
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold tracking-wide">
              Why Choose Us?
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
              Smart. Secure.{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Seamless.
              </span>
            </h2>
            <p className="mt-4 text-slate-600 text-base sm:text-lg">
              Experience a next-generation credit card application system built for your convenience and security.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="group rounded-3xl bg-white/95 border border-blue-100 hover:border-blue-300 p-8 text-center shadow-[0_12px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_40px_rgba(37,99,235,0.12)] transition-all"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 border border-blue-200/80 text-blue-600 flex items-center justify-center mx-auto mb-6 group-hover:scale-105 transition-transform">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{card.title}</h3>
                  <p className="mt-2 text-sm text-slate-500 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DARK NAVY SECTION: HOW IT WORKS (4-STEP PROCESS + COMPLETION BANNER) */}
      <section
        id="how-it-works"
        className="relative py-24 overflow-hidden text-white"
        style={{
          background:
            'radial-gradient(circle at 25% 55%, rgba(25, 82, 214, 0.3) 0%, #050f2e 75%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-sky-300 text-xs font-semibold tracking-wide">
              Simple 4-Step Process
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              How It Works?
            </h2>
            <p className="mt-3 text-blue-100/75 text-base sm:text-lg">
              Get your credit card in just a few easy steps.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {howItWorksSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="relative flex flex-col items-center">
                  {idx < howItWorksSteps.length - 1 && (
                    <div className="hidden lg:flex items-center justify-center absolute -right-5 top-1/2 -translate-y-1/2 text-sky-400/60 z-20">
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  )}

                  <div className="w-full h-full relative rounded-3xl bg-gradient-to-b from-[#0b1b47]/85 to-[#060f2b]/95 border border-blue-400/20 hover:border-sky-400/45 pt-9 pb-7 px-6 text-center shadow-[0_12px_35px_rgba(2,8,28,0.65)] transition-all">
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-sky-400 text-white font-extrabold text-sm flex items-center justify-center shadow-[0_0_16px_rgba(56,189,248,0.6)]">
                      {step.num}
                    </div>

                    <div className="w-14 h-14 rounded-2xl bg-blue-500/15 border border-blue-400/30 text-sky-300 flex items-center justify-center mx-auto mb-5">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm text-blue-200/70 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom "Complete. You're all set!" Glass Banner */}
          <div className="mt-12 max-w-2xl mx-auto">
            <div className="rounded-3xl bg-gradient-to-r from-[#0a1c4a]/90 via-[#0e2663]/90 to-[#0a1c4a]/90 border border-blue-400/25 px-7 py-5 flex items-center justify-between gap-4 shadow-[0_16px_45px_rgba(5,16,52,0.85)]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-400/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center shadow-[0_0_20px_rgba(52,211,153,0.4)] shrink-0">
                  <Check className="w-6 h-6 stroke-[2.75]" />
                </div>
                <div>
                  <p className="text-base sm:text-lg font-bold text-white">
                    Complete. You're all set!
                  </p>
                  <p className="text-xs text-blue-200/70">
                    Instant virtual card credentials & BCrypt PIN ready to use
                  </p>
                </div>
              </div>

              <button
                onClick={() => onStartApply()}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-500/25 hover:bg-blue-500/40 border border-blue-400/35 text-sky-200 text-xs font-semibold transition"
              >
                Start Now
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LIGHT ICE-BLUE SECTION: CARD TIERS SHOWCASE */}
      <section
        id="features"
        className="relative py-24 bg-gradient-to-b from-[#eef3fc] via-[#f4f7fe] to-[#eef3fc]"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Tailored Credit Lines
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Choose Your Virtual Card Tier
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              Automated underwriting instantly assigns your credit tier and limit based on your income and credit score.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Standard Card Tier (Crisp Light Card) */}
            <div className="rounded-3xl bg-white border border-blue-100 p-8 flex flex-col justify-between shadow-[0_14px_35px_rgba(15,23,42,0.06)]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
                    STANDARD TIER
                  </span>
                  <span className="text-2xl font-extrabold text-slate-900">₹3,000 Limit</span>
                </div>
                <h3 className="mt-5 text-2xl font-bold text-slate-900">CreditCard Pro Standard</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Everyday digital spending power with instant virtual card issuance and zero annual fee.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    Credit Score 600+ & Annual Income ₹20,000+
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    Instant 16-digit Visa card & BCrypt 4-digit PIN
                  </li>
                </ul>
              </div>
              <button
                onClick={() => onStartApply('STANDARD')}
                className="mt-8 w-full py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition"
              >
                Apply for Standard Card
              </button>
            </div>

            {/* Premium Card Tier (Contrast Royal-Navy Card) */}
            <div className="relative rounded-3xl bg-gradient-to-br from-[#0e286e] via-[#081742] to-[#050e29] border border-blue-400/35 p-8 flex flex-col justify-between text-white shadow-[0_20px_45px_rgba(15,35,95,0.28)] overflow-hidden">
              <div className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-sky-400/20 blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 text-slate-950 text-xs font-extrabold">
                    PREMIUM TIER
                  </span>
                  <span className="text-2xl font-extrabold text-white">₹10,000 Limit</span>
                </div>
                <h3 className="mt-5 text-2xl font-bold text-white">CreditCard Pro Premium</h3>
                <p className="mt-2 text-sm text-blue-100/80">
                  Higher credit limit, priority rewards, and instant global online card controls.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-blue-100">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                    Credit Score 600+ & Annual Income ₹80,000+
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                    500 welcome reward points & freeze/unfreeze controls
                  </li>
                </ul>
              </div>
              <button
                onClick={() => onStartApply('PREMIUM')}
                className="relative z-10 mt-8 w-full py-3.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-600 text-white font-semibold text-sm shadow-[0_0_24px_rgba(37,99,235,0.6)] transition"
              >
                Apply for Premium Card
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. DARK NAVY SECTION: TESTIMONIALS */}
      <section
        className="relative py-24 overflow-hidden text-white"
        style={{
          background:
            'radial-gradient(circle at 75% 50%, rgba(28, 88, 224, 0.28) 0%, #040c26 75%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-sky-300 text-xs font-semibold tracking-wide">
              Trusted by Millions
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              What Our Users Say
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Testimonial Carousel Card */}
            <div className="lg:col-span-7 flex items-center gap-3 sm:gap-5">
              <button
                onClick={handlePrevTestimonial}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-blue-500/25 border border-blue-400/25 flex items-center justify-center text-blue-200 hover:text-white shrink-0 transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="flex-1 rounded-3xl bg-gradient-to-b from-[#0c1d4d]/85 to-[#06102e]/95 border border-blue-400/25 p-7 sm:p-9 shadow-[0_18px_45px_rgba(2,8,28,0.75)]">
                <div className="text-4xl font-serif text-sky-400 leading-none mb-2">“</div>
                <p className="text-base sm:text-lg text-blue-50/95 leading-relaxed">
                  {activeTestimonial.quote}
                </p>

                <div className="mt-7 pt-5 border-t border-blue-400/15 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-sky-400 text-white font-bold text-sm flex items-center justify-center shadow-md">
                      {activeTestimonial.initials}
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm sm:text-base">
                        {activeTestimonial.name}
                      </p>
                      <p className="text-xs text-blue-200/70">{activeTestimonial.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={handleNextTestimonial}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full bg-white/[0.08] hover:bg-blue-500/25 border border-blue-400/25 flex items-center justify-center text-blue-200 hover:text-white shrink-0 transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right Security Shield + Floating Card Showcase */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[380px] pt-10">
                <div className="absolute -top-2 right-6 z-20 w-24 h-28 rounded-3xl bg-gradient-to-b from-sky-400/35 to-blue-600/35 border border-sky-300/50 backdrop-blur-md flex items-center justify-center shadow-[0_0_40px_rgba(56,189,248,0.55)]">
                  <div className="w-14 h-14 rounded-2xl bg-blue-500/40 border border-sky-200/50 flex items-center justify-center text-white">
                    <Lock className="w-7 h-7" />
                  </div>
                </div>

                <div className="transform rotate-2">
                  <VirtualCardVisual
                    cardNumber="1234 5678 9012 3456"
                    expiry="12/28"
                    tier="PREMIUM"
                    holderName="KAUSHIK"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LIGHT FOOTER */}
      <footer
        id="contact"
        className="bg-gradient-to-b from-[#eef3fc] to-[#e4ecfa] text-slate-600 border-t border-blue-200/70 pt-16 pb-10"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-blue-200/80">
            <div className="lg:col-span-4 space-y-3">
              <BrandLogo />
              <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
                Secure Today. Smarter Tomorrow. Automated credit card origination & instant virtual card issuance.
              </p>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Quick Links</h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    onClick={() => {
                      onNavigate('landing');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-blue-600 transition"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onScrollSection('about')}
                    className="hover:text-blue-600 transition"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onScrollSection('features')}
                    className="hover:text-blue-600 transition"
                  >
                    Features
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onScrollSection('how-it-works')}
                    className="hover:text-blue-600 transition"
                  >
                    How It Works
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Support</h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="mailto:support@creditcardpro.in" className="hover:text-blue-600 transition">
                    Contact Us (support@creditcardpro.in)
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => onScrollSection('how-it-works')}
                    className="hover:text-blue-600 transition"
                  >
                    FAQs
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onStartApply()}
                    className="hover:text-blue-600 transition"
                  >
                    Help Center & Application Guide
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Follow Us</h4>
              <div className="flex items-center gap-3 pt-1">
                {[
                  { icon: Globe, label: 'LinkedIn', href: 'https://linkedin.com' },
                  { icon: Code2, label: 'GitHub', href: 'https://github.com' },
                  { icon: PlayCircle, label: 'YouTube', href: 'https://youtube.com' },
                  { icon: Share2, label: 'Twitter', href: 'https://twitter.com' }
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="w-9 h-9 rounded-xl bg-white hover:bg-blue-600 border border-blue-200 flex items-center justify-center text-slate-700 hover:text-white shadow-sm transition"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2026 CreditCard Pro. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <span>Privacy Policy</span>
              <span>|</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}