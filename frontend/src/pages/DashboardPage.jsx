import React, { useState } from 'react';
import {
  LayoutDashboard,
  CreditCard,
  History,
  User,
  Settings,
  LogOut,
  Bell,
  TrendingUp,
  Lock,
  Download,
  CheckCircle2,
  X,
  Check,
  Eye,
  EyeOff,
  Copy,
  Snowflake,
  Globe,
  ShoppingBag,
  Mail,
  IdCard,
  Award,
  FilePlus2,
  Calculator,
  Gift,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Send
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import VirtualCardVisual from '../components/VirtualCardVisual';
import PinModal from '../components/PinModal';

export default function DashboardPage({
  form,
  applicationResult,
  initials,
  cardActive,
  toastMsg,
  setToastMsg,
  triggerToast,
  showPinModal,
  setShowPinModal,
  pinInput,
  setPinInput,
  pinError,
  setPinError,
  pinLoading,
  onActivatePin,
  onOpenApplyForm,
  onLogout
}) {
  const [dashTab, setDashTab] = useState('dashboard');
  const [showFullCard, setShowFullCard] = useState(true);
  const [cardFrozen, setCardFrozen] = useState(false);
  const [onlinePayments, setOnlinePayments] = useState(true);
  const [intlUsage, setIntlUsage] = useState(false);
  const [smsAlerts, setSmsAlerts] = useState(true);

  // Interactive Card Usage (Merchant Payment Simulator)
  const [merchantName, setMerchantName] = useState('Amazon India');
  const [purchaseAmount, setPurchaseAmount] = useState('499');
  const [customTransactions, setCustomTransactions] = useState([]);

  // Interactive Eligibility Pre-Check Estimator state
  const [simIncome, setSimIncome] = useState(Number(form.annualIncome) || 85000);
  const [simScore, setSimScore] = useState(Number(form.creditScore) || 750);

  const hasIssuedCard = applicationResult?.status === 'APPROVED';
  const applicantDisplayName = form.applicantName || 'Member';
  const cardTierDisplay = applicationResult?.cardTier || 'NOT ISSUED';
  const totalCreditLimit = Number(applicationResult?.creditLimit) || 0;

  const totalSpent = customTransactions.reduce((sum, tx) => sum + tx.numericAmount, 0);
  const availableCredit = Math.max(0, totalCreditLimit - totalSpent);
  const utilizationPct =
    totalCreditLimit > 0 ? Math.min(100, Math.round((totalSpent / totalCreditLimit) * 100)) : 0;

  const fullCardNumberDisplay =
    applicationResult?.fullDemoNumber || '4532 •••• •••• ••••';
  const maskedCardNumberDisplay =
    applicationResult?.maskedCardNumber || '**** **** **** ****';
  const displayedCardNumber = showFullCard
    ? fullCardNumberDisplay
    : maskedCardNumberDisplay;

  const handleMakePurchase = (e) => {
    e.preventDefault();
    if (!hasIssuedCard) {
      triggerToast('Apply for a virtual card first.');
      return;
    }
    if (!cardActive) {
      setPinError('');
      setShowPinModal(true);
      triggerToast('Please set your 4-digit PIN first to activate payments.');
      return;
    }
    if (cardFrozen) {
      triggerToast('Your card is currently frozen. Unfreeze it to make payments.');
      return;
    }
    const amt = Number(purchaseAmount);
    if (!amt || amt <= 0) {
      triggerToast('Enter a valid amount greater than ₹0.');
      return;
    }
    if (amt > availableCredit) {
      triggerToast(`Declined: Amount exceeds available limit (₹${availableCredit.toLocaleString()}).`);
      return;
    }

    const newTx = {
      id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      merchant: merchantName.trim() || 'Online Merchant',
      category: 'Card Purchase',
      date: 'Just now',
      amount: `-₹${amt.toLocaleString()}`,
      numericAmount: amt,
      status: 'Approved'
    };

    setCustomTransactions((prev) => [newTx, ...prev]);
    setPurchaseAmount('');
    triggerToast(`Payment of ₹${amt.toLocaleString()} at ${newTx.merchant} approved!`);
  };

  const getSimulatedOutcome = () => {
    if (simScore < 600 || simIncome < 20000) {
      return {
        eligible: false,
        tier: 'INELIGIBLE',
        limit: '₹0',
        note: 'Requires Credit Score ≥ 600 and Annual Income ≥ ₹20,000'
      };
    }
    if (simIncome >= 80000) {
      return {
        eligible: true,
        tier: 'PREMIUM TIER',
        limit: '₹10,000',
        note: 'Qualifies for CreditCard Pro Premium with 500 bonus points'
      };
    }
    return {
      eligible: true,
      tier: 'STANDARD TIER',
      limit: '₹3,000',
      note: 'Qualifies for CreditCard Pro Standard with zero annual fee'
    };
  };

  const simOutcome = getSimulatedOutcome();

  const allTransactions = hasIssuedCard
    ? [
        ...customTransactions,
        {
          id: 'TXN-9041',
          merchant: 'Virtual Card Issuance',
          category: 'Card Origination',
          date: 'Today',
          amount: '₹0.00',
          numericAmount: 0,
          status: 'Completed'
        },
        {
          id: 'TXN-9040',
          merchant: 'Welcome Rewards Bonus',
          category: 'Cashback & Points',
          date: 'Today',
          amount: '+500 pts',
          numericAmount: 0,
          status: 'Credited'
        }
      ]
    : [];

  const handleDownloadStatement = () => {
    if (!hasIssuedCard) {
      triggerToast('Apply and get approved for a virtual card first to export statements.');
      return;
    }
    const content = [
      'CREDITCARD PRO - VIRTUAL CARD STATEMENT',
      '========================================',
      `Cardholder: ${applicantDisplayName}`,
      `Card Tier: ${cardTierDisplay}`,
      `Card Number: ${maskedCardNumberDisplay}`,
      `Total Credit Limit: INR ${totalCreditLimit.toLocaleString()}`,
      `Available Credit: INR ${availableCredit.toLocaleString()}`,
      `Card Status: ${cardActive ? 'ACTIVE' : 'INACTIVE'}`,
      `Generated On: ${new Date().toLocaleDateString()}`,
      '',
      'Transactions:',
      ...allTransactions.map(
        (t, idx) => `${idx + 1}. [${t.id}] ${t.merchant} (${t.category}) ....... ${t.amount}`
      )
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CreditCardPro_Statement.txt';
    a.click();
    URL.revokeObjectURL(url);
    triggerToast('Statement downloaded!');
  };

  const navItems = [
    { id: 'dashboard', label: 'Member Home', icon: LayoutDashboard },
    { id: 'card', label: 'My Virtual Card', icon: CreditCard },
    { id: 'history', label: 'Transactions', icon: History },
    { id: 'apply-hub', label: 'Apply for Card', icon: FilePlus2 },
    { id: 'estimator', label: 'Eligibility Check', icon: Calculator },
    { id: 'rewards', label: 'Rewards & Offers', icon: Gift },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const glassCard =
    'bg-white/85 backdrop-blur-md rounded-3xl border border-blue-200/60 shadow-[0_10px_30px_rgba(15,35,95,0.06)]';

  return (
    <div
      className="min-h-screen flex relative overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 85% 12%, rgba(96, 165, 250, 0.22) 0%, transparent 45%), radial-gradient(circle at 22% 88%, rgba(129, 140, 248, 0.2) 0%, transparent 50%), linear-gradient(135deg, #e8f0fe 0%, #eef3fc 50%, #e3ecfc 100%)'
      }}
    >
      {/* Left Deep-Navy Gradient Banking Sidebar */}
      <aside className="hidden md:flex md:w-64 flex-col justify-between bg-gradient-to-b from-[#061436] via-[#091d52] to-[#050f2b] text-white p-5 shrink-0 border-r border-blue-400/15 shadow-2xl relative z-10">
        <div>
          <div className="px-2 py-2">
            <BrandLogo light />
          </div>

          <nav className="mt-7 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = dashTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setDashTab(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_6px_18px_rgba(37,99,235,0.45)]'
                      : 'text-blue-200/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  {item.id === 'apply-hub' && !hasIssuedCard && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-slate-950">
                      NEW
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-blue-200/80 hover:bg-white/10 hover:text-white transition"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </aside>

      {/* Right Main Banking Hub */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <header className="mx-6 sm:mx-10 mt-6 px-6 py-4 rounded-2xl bg-white/75 backdrop-blur-lg border border-blue-200/60 shadow-[0_8px_24px_rgba(15,35,95,0.05)] flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Welcome back, {applicantDisplayName}!
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
              {hasIssuedCard && cardActive
                ? `Your ${cardTierDisplay} virtual card is active and ready to spend`
                : 'Your personal CreditCard Pro banking hub — apply, activate & manage cards'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenApplyForm()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-600 text-white text-xs sm:text-sm font-semibold shadow-md shadow-blue-600/20 transition"
            >
              <FilePlus2 className="w-4 h-4" />
              {hasIssuedCard ? 'New Application' : 'Apply for Credit Card'}
            </button>

            <button
              onClick={() => triggerToast('All account & BCrypt security checks are active.')}
              className="w-10 h-10 rounded-full bg-white/90 border border-blue-200/70 flex items-center justify-center text-slate-600 hover:bg-blue-50 shadow-sm transition"
            >
              <Bell className="w-4 h-4" />
            </button>

            <button
              onClick={() => setDashTab('profile')}
              title="Open Profile"
              className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0b2466] to-blue-700 text-white font-bold text-sm flex items-center justify-center shadow-sm"
            >
              {initials}
            </button>
          </div>
        </header>

        {/* Mobile Tab Bar */}
        <div className="flex md:hidden gap-2 overflow-x-auto px-6 pt-3 pb-1">
          {navItems.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setDashTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold shrink-0 ${
                dashTab === tab.id ? 'bg-blue-600 text-white' : 'bg-white/85 text-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {toastMsg && (
          <div className="mx-6 sm:mx-10 mt-4 p-3.5 rounded-2xl bg-emerald-600 text-white text-sm font-medium flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{toastMsg}</span>
            </div>
            <button onClick={() => setToastMsg('')}>
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* TAB 1: MEMBER HOME */}
        {dashTab === 'dashboard' && (
          <main className="px-6 sm:px-10 py-6 space-y-6 max-w-6xl">
            {!hasIssuedCard && (
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#07163b] via-[#0e2d7a] to-[#1644b8] text-white p-7 sm:p-8 shadow-[0_18px_40px_rgba(11,36,102,0.28)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-sky-400/20 blur-2xl" />
                <div className="space-y-2 max-w-xl relative z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-sky-200 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    Instant Digital Origination
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold">
                    Ready to Apply for Your Virtual Credit Card?
                  </h2>
                  <p className="text-blue-100/85 text-sm leading-relaxed">
                    Complete the 3-step application with your National ID, annual income, and credit score for instant automated underwriting and virtual card issuance.
                  </p>
                </div>
                <button
                  onClick={() => onOpenApplyForm()}
                  className="relative z-10 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#07163b] hover:bg-blue-50 font-bold text-sm shadow-md shrink-0 transition"
                >
                  Enter Application Details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Top Row: Virtual Card Preview + Available Credit & Card Status */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center gap-3">
                <VirtualCardVisual
                  cardNumber={
                    hasIssuedCard ? displayedCardNumber : '4532 •••• •••• 0000'
                  }
                  expiry={hasIssuedCard ? '12/28' : 'MM/YY'}
                  tier={hasIssuedCard ? cardTierDisplay : 'PREVIEW'}
                  holderName={applicantDisplayName}
                  frozen={cardFrozen}
                />
                {hasIssuedCard && (
                  <div className="flex flex-wrap items-center justify-between gap-2 px-2">
                    <span className="text-xs text-slate-600 font-medium">
                      CVV:{' '}
                      <strong className="font-mono text-slate-900">
                        {showFullCard ? applicationResult?.cvv || '482' : '•••'}
                      </strong>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowFullCard(!showFullCard)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/90 border border-blue-200 text-xs font-semibold text-slate-700 hover:bg-blue-50"
                      >
                        {showFullCard ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        {showFullCard ? 'Hide Details' : 'Show Details'}
                      </button>
                      <button
                        onClick={() => {
                          navigator.clipboard?.writeText(fullCardNumberDisplay.replace(/\s+/g, ''));
                          triggerToast('Card number copied!');
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        Copy Card #
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                <div className={`${glassCard} p-6`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">Available Credit</p>
                      <p className="text-3xl font-extrabold text-slate-900 mt-1">
                        ₹{availableCredit.toLocaleString()}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        {hasIssuedCard
                          ? `Total Limit ₹${totalCreditLimit.toLocaleString()} • Used ₹${totalSpent.toLocaleString()}`
                          : 'Submit application to unlock limit'}
                      </p>
                    </div>
                    <div className="w-11 h-11 rounded-xl bg-emerald-100/80 text-emerald-600 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                  </div>

                  {hasIssuedCard && (
                    <div className="mt-4">
                      <div className="flex justify-between text-[11px] font-semibold text-slate-500 mb-1">
                        <span>Credit Utilization</span>
                        <span>{utilizationPct}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-blue-100 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all"
                          style={{ width: `${utilizationPct}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className={`${glassCard} p-6 flex items-center justify-between`}>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Card Status</p>
                    <p
                      className={`text-xl font-extrabold mt-1 ${
                        !hasIssuedCard
                          ? 'text-blue-600'
                          : cardFrozen
                          ? 'text-slate-500'
                          : cardActive
                          ? 'text-emerald-600'
                          : 'text-amber-500'
                      }`}
                    >
                      {!hasIssuedCard
                        ? 'Not Applied Yet'
                        : cardFrozen
                        ? 'Frozen'
                        : cardActive
                        ? 'Active & PIN Secured'
                        : 'Inactive (PIN Required)'}
                    </p>
                  </div>

                  {!hasIssuedCard ? (
                    <button
                      onClick={() => onOpenApplyForm()}
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm"
                    >
                      Apply Now
                    </button>
                  ) : cardActive ? (
                    <div className="w-11 h-11 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm">
                      <Check className="w-6 h-6 stroke-[2.5]" />
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setPinError('');
                        setShowPinModal(true);
                      }}
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm"
                    >
                      Set 4-Digit PIN
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Interactive "Use Your Credit Card" Payment Terminal once issued */}
            {hasIssuedCard && (
              <div className={`${glassCard} p-6`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Use Your Virtual Credit Card (Instant Merchant Payment)
                    </h2>
                    <p className="text-xs text-slate-500">
                      Test spending with your active card and see live balance & ledger updates
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      cardActive && !cardFrozen
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {cardActive && !cardFrozen ? 'Ready for Payments' : 'Activate / Unfreeze First'}
                  </span>
                </div>

                <form
                  onSubmit={handleMakePurchase}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
                >
                  <div className="sm:col-span-5">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Merchant Name
                    </label>
                    <input
                      type="text"
                      placeholder="Amazon India / Swiggy / Uber"
                      value={merchantName}
                      onChange={(e) => setMerchantName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-blue-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="sm:col-span-4">
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Amount (₹)
                    </label>
                    <input
                      type="number"
                      min="1"
                      placeholder="499"
                      value={purchaseAmount}
                      onChange={(e) => setPurchaseAmount(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-blue-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-600 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm"
                    >
                      <Send className="w-4 h-4" />
                      Pay with Card
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Banking Features Grid */}
            <div className={`${glassCard} p-6`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-slate-900">Member Banking Features</h2>
                <span className="text-xs text-slate-500">Select a service below</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  onClick={() => setDashTab('card')}
                  className="text-left p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50/90 hover:from-blue-100/80 hover:to-indigo-100/80 border border-blue-200/90 transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-3 shadow-sm">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <p className="font-bold text-slate-900 text-sm">Card Credentials & Freeze</p>
                  <p className="text-xs text-slate-600 mt-1">
                    Reveal 16-digit number, CVV, copy, or freeze card
                  </p>
                </button>

                <button
                  onClick={() => setDashTab('estimator')}
                  className="text-left p-4 rounded-2xl bg-gradient-to-br from-indigo-50/80 to-purple-50/70 hover:from-indigo-100/70 hover:to-purple-100/70 border border-indigo-200/70 transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center mb-3 shadow-sm">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <p className="font-bold text-slate-900 text-sm">Eligibility Estimator</p>
                  <p className="text-xs text-slate-600 mt-1">
                    Simulate your tier & limit before applying
                  </p>
                </button>

                <button
                  onClick={() => {
                    if (!hasIssuedCard) {
                      triggerToast('Apply for a card first to set your 4-digit PIN.');
                      return;
                    }
                    setPinError('');
                    setShowPinModal(true);
                  }}
                  className="text-left p-4 rounded-2xl bg-gradient-to-br from-emerald-50/80 to-teal-50/70 hover:from-emerald-100/70 hover:to-teal-100/70 border border-emerald-200/70 transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-3 shadow-sm">
                    <Lock className="w-5 h-5" />
                  </div>
                  <p className="font-bold text-slate-900 text-sm">BCrypt PIN Activation</p>
                  <p className="text-xs text-slate-600 mt-1">
                    Set or update your encrypted 4-digit security PIN
                  </p>
                </button>

                <button
                  onClick={() => setDashTab('rewards')}
                  className="text-left p-4 rounded-2xl bg-gradient-to-br from-amber-50/85 to-orange-50/70 hover:from-amber-100/70 hover:to-orange-100/70 border border-amber-200/70 transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center mb-3 shadow-sm">
                    <Gift className="w-5 h-5" />
                  </div>
                  <p className="font-bold text-slate-900 text-sm">Rewards & Offers</p>
                  <p className="text-xs text-slate-600 mt-1">
                    Explore welcome bonus points & cashback perks
                  </p>
                </button>
              </div>
            </div>
          </main>
        )}

        {/* TAB 2: APPLY FOR CARD HUB */}
        {dashTab === 'apply-hub' && (
          <main className="px-6 sm:px-10 py-6 max-w-5xl space-y-6">
            <div className={`${glassCard} p-6 sm:p-8 space-y-6`}>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Select a Card Tier & Enter Application Details
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Your account details ({applicantDisplayName} • {form.email}) will be pre-filled in the application form.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-blue-200/80 p-6 flex flex-col justify-between bg-white/90 shadow-sm">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                      STANDARD TIER
                    </span>
                    <h3 className="text-xl font-extrabold text-slate-900 mt-3">
                      ₹3,000 Credit Limit
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Requires Credit Score ≥ 600 and Annual Income ≥ ₹20,000
                    </p>
                  </div>
                  <button
                    onClick={() => onOpenApplyForm('STANDARD')}
                    className="mt-6 w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2"
                  >
                    Fill Standard Application
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="rounded-2xl border border-blue-400/40 p-6 flex flex-col justify-between bg-gradient-to-br from-[#0c235c] to-[#061336] text-white shadow-lg">
                  <div>
                    <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-bold">
                      PREMIUM TIER
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-3">
                      ₹10,000 Credit Limit
                    </h3>
                    <p className="text-xs text-blue-200/80 mt-1">
                      Requires Credit Score ≥ 600 and Annual Income ≥ ₹80,000
                    </p>
                  </div>
                  <button
                    onClick={() => onOpenApplyForm('PREMIUM')}
                    className="mt-6 w-full py-3 rounded-xl bg-blue-500 hover:bg-blue-400 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md"
                  >
                    Fill Premium Application
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* TAB 3: MY VIRTUAL CARD */}
        {dashTab === 'card' && (
          <main className="px-6 sm:px-10 py-6 space-y-6 max-w-5xl">
            {!hasIssuedCard ? (
              <div className={`${glassCard} p-10 text-center space-y-4`}>
                <CreditCard className="w-12 h-12 text-blue-600 mx-auto" />
                <h2 className="text-xl font-bold text-slate-900">No Virtual Card Issued Yet</h2>
                <p className="text-sm text-slate-500 max-w-md mx-auto">
                  Submit your credit card application first. Once approved, your 16-digit card number, CVV, and PIN activation controls will appear here.
                </p>
                <button
                  onClick={() => onOpenApplyForm()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
                >
                  Apply for Credit Card
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className={`${glassCard} p-6 sm:p-8 space-y-6`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Virtual Card Controls</h2>
                    <p className="text-sm text-slate-500">
                      Inspect credentials, copy card number, or temporarily freeze your card
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => setShowFullCard(!showFullCard)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-blue-200 text-slate-700 text-xs font-semibold hover:bg-blue-50"
                    >
                      {showFullCard ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      {showFullCard ? 'Mask Number' : 'Reveal Number'}
                    </button>
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(fullCardNumberDisplay.replace(/\s+/g, ''));
                        triggerToast('Card number copied to clipboard!');
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
                    >
                      <Copy className="w-4 h-4" />
                      Copy Number
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
                  <div className="lg:col-span-6">
                    <VirtualCardVisual
                      cardNumber={displayedCardNumber}
                      expiry="12/28"
                      tier={cardTierDisplay}
                      holderName={applicantDisplayName}
                      frozen={cardFrozen}
                    />
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4 bg-blue-50/70 p-4 rounded-2xl border border-blue-200/70 text-sm">
                      <div>
                        <span className="text-xs text-slate-500 block">Card ID (DB)</span>
                        <span className="font-bold text-slate-900">#{applicationResult?.cardId}</span>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 block">Security CVV</span>
                        <span className="font-mono font-bold text-slate-900">
                          {showFullCard ? applicationResult?.cvv || '482' : '•••'}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 block">Available Limit</span>
                        <span className="font-bold text-emerald-600">
                          ₹{availableCredit.toLocaleString()}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 block">PIN Status</span>
                        <span className="font-bold text-slate-900">
                          {cardActive ? '4-Digit PIN Set' : 'Not Set'}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        onClick={() => {
                          setCardFrozen(!cardFrozen);
                          triggerToast(!cardFrozen ? 'Card temporarily frozen.' : 'Card unfrozen.');
                        }}
                        className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition ${
                          cardFrozen
                            ? 'bg-amber-50 border-amber-300 text-amber-700'
                            : 'bg-white border-blue-200 text-slate-700 hover:bg-blue-50'
                        }`}
                      >
                        <Snowflake className="w-4 h-4" />
                        {cardFrozen ? 'Unfreeze Card' : 'Freeze Card'}
                      </button>

                      <button
                        onClick={() => {
                          setPinError('');
                          setShowPinModal(true);
                        }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
                      >
                        <Lock className="w-4 h-4" />
                        {cardActive ? 'Update 4-Digit PIN' : 'Set 4-Digit PIN'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        )}

        {/* TAB 4: ELIGIBILITY PRE-CHECK ESTIMATOR */}
        {dashTab === 'estimator' && (
          <main className="px-6 sm:px-10 py-6 max-w-4xl">
            <div className={`${glassCard} p-6 sm:p-8 space-y-6`}>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Instant Eligibility & Credit Limit Estimator
                </h2>
                <p className="text-sm text-slate-500">
                  Adjust your annual income and credit score to preview the automated underwriting decision
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm font-semibold text-slate-700 mb-1">
                      <span>Annual Income (INR)</span>
                      <span className="text-blue-600">₹{Number(simIncome).toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min="10000"
                      max="200000"
                      step="5000"
                      value={simIncome}
                      onChange={(e) => setSimIncome(Number(e.target.value))}
                      className="w-full accent-blue-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm font-semibold text-slate-700 mb-1">
                      <span>Credit Score (300–850)</span>
                      <span className="text-blue-600">{simScore}</span>
                    </div>
                    <input
                      type="range"
                      min="300"
                      max="850"
                      step="10"
                      value={simScore}
                      onChange={(e) => setSimScore(Number(e.target.value))}
                      className="w-full accent-blue-600"
                    />
                  </div>
                </div>

                <div
                  className={`rounded-2xl p-6 border flex flex-col justify-between ${
                    simOutcome.eligible
                      ? 'bg-emerald-50/85 border-emerald-200'
                      : 'bg-rose-50/85 border-rose-200'
                  }`}
                >
                  <div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        simOutcome.eligible
                          ? 'bg-emerald-600 text-white'
                          : 'bg-rose-600 text-white'
                      }`}
                    >
                      {simOutcome.tier}
                    </span>
                    <p className="text-3xl font-extrabold text-slate-900 mt-3">
                      {simOutcome.limit}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">{simOutcome.note}</p>
                  </div>

                  <button
                    onClick={() =>
                      onOpenApplyForm(simIncome >= 80000 ? 'PREMIUM' : 'STANDARD')
                    }
                    className="mt-5 w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
                  >
                    Proceed to Official Application
                  </button>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* TAB 5: REWARDS & OFFERS */}
        {dashTab === 'rewards' && (
          <main className="px-6 sm:px-10 py-6 max-w-5xl">
            <div className={`${glassCard} p-6 sm:p-8 space-y-6`}>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Member Rewards & Perks</h2>
                  <p className="text-sm text-slate-500">
                    Exclusive cashback and welcome points available on your virtual card
                  </p>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                  {hasIssuedCard ? '500 Pts Credited' : '500 Pts on Approval'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200/70 space-y-2">
                  <Gift className="w-6 h-6 text-blue-600" />
                  <h3 className="font-bold text-slate-900">500 Welcome Points</h3>
                  <p className="text-xs text-slate-600">
                    Automatically credited upon virtual card approval & PIN activation.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 space-y-2">
                  <ShieldCheck className="w-6 h-6 text-emerald-600" />
                  <h3 className="font-bold text-slate-900">Zero Liability Protection</h3>
                  <p className="text-xs text-slate-600">
                    Instant card freeze/unfreeze and BCrypt-hashed 4-digit PIN security.
                  </p>
                </div>
                <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/70 space-y-2">
                  <Award className="w-6 h-6 text-amber-500" />
                  <h3 className="font-bold text-slate-900">Zero Annual Fee</h3>
                  <p className="text-xs text-slate-600">
                    Both Standard and Premium virtual tiers carry ₹0 issuance and annual charges.
                  </p>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* TAB 6: TRANSACTION HISTORY */}
        {dashTab === 'history' && (
          <main className="px-6 sm:px-10 py-6 max-w-5xl">
            <div className={`${glassCard} p-6 sm:p-8`}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Transaction History</h2>
                  <p className="text-sm text-slate-500">
                    Recent ledger entries for card {maskedCardNumberDisplay}
                  </p>
                </div>
                <button
                  onClick={handleDownloadStatement}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-slate-700 text-xs font-semibold"
                >
                  <Download className="w-4 h-4 text-blue-600" />
                  Export Statement
                </button>
              </div>

              {allTransactions.length === 0 ? (
                <p className="text-sm text-slate-500 py-6 text-center">
                  No transactions yet. Apply for and activate your virtual card to view ledger entries.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-blue-100 text-xs uppercase text-slate-400">
                        <th className="py-3 px-4">Reference</th>
                        <th className="py-3 px-4">Description</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-blue-100/70 text-sm">
                      {allTransactions.map((tx) => (
                        <tr key={tx.id} className="hover:bg-blue-50/40">
                          <td className="py-3.5 px-4 font-mono text-xs text-slate-500">{tx.id}</td>
                          <td className="py-3.5 px-4 font-semibold text-slate-900">{tx.merchant}</td>
                          <td className="py-3.5 px-4 text-slate-600">{tx.category}</td>
                          <td className="py-3.5 px-4 text-slate-600">{tx.date}</td>
                          <td className="py-3.5 px-4">
                            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
                              {tx.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right font-bold text-slate-900">
                            {tx.amount}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </main>
        )}

        {/* TAB 7: PROFILE */}
        {dashTab === 'profile' && (
          <main className="px-6 sm:px-10 py-6 max-w-4xl">
            <div className={`${glassCard} p-6 sm:p-8 space-y-6`}>
              <div className="flex items-center gap-4 pb-6 border-b border-blue-100">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0b2466] to-blue-700 text-white font-extrabold text-xl flex items-center justify-center shadow-md">
                  {initials}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{applicantDisplayName}</h2>
                  <p className="text-sm text-slate-500">
                    {hasIssuedCard
                      ? `${cardTierDisplay} Tier Cardholder • Application #${applicationResult?.applicationId}`
                      : 'Registered Member • Ready to Apply'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/70 flex items-center gap-3">
                  <User className="w-5 h-5 text-blue-600 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Full Legal Name</p>
                    <p className="font-semibold text-slate-900">{applicantDisplayName}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/70 flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-600 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Email Address</p>
                    <p className="font-semibold text-slate-900">{form.email || 'Not set'}</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/70 flex items-center gap-3">
                  <IdCard className="w-5 h-5 text-blue-600 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">National ID</p>
                    <p className="font-semibold text-slate-900">
                      {form.nationalId || 'Provided during application'}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/70 flex items-center gap-3">
                  <Award className="w-5 h-5 text-amber-500 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500">Financial Profile</p>
                    <p className="font-semibold text-slate-900">
                      Score {form.creditScore} • ₹{Number(form.annualIncome).toLocaleString()}/yr
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* TAB 8: SETTINGS */}
        {dashTab === 'settings' && (
          <main className="px-6 sm:px-10 py-6 max-w-4xl">
            <div className={`${glassCard} p-6 sm:p-8 space-y-6`}>
              <div>
                <h2 className="text-xl font-bold text-slate-900">Card & Security Settings</h2>
                <p className="text-sm text-slate-500">
                  Manage PIN security, payment channels, and real-time notifications
                </p>
              </div>

              <div className="divide-y divide-blue-100">
                {[
                  {
                    icon: ShoppingBag,
                    title: 'Online & E-Commerce Payments',
                    desc: 'Allow virtual card transactions on web and mobile merchants',
                    enabled: onlinePayments,
                    toggle: () => {
                      setOnlinePayments(!onlinePayments);
                      triggerToast('Online payment preference updated.');
                    }
                  },
                  {
                    icon: Globe,
                    title: 'International Usage',
                    desc: 'Enable foreign currency transactions with zero markup',
                    enabled: intlUsage,
                    toggle: () => {
                      setIntlUsage(!intlUsage);
                      triggerToast('International usage preference updated.');
                    }
                  },
                  {
                    icon: Bell,
                    title: 'Instant Transaction Alerts',
                    desc: 'Receive immediate email & SMS alerts for every authorization',
                    enabled: smsAlerts,
                    toggle: () => {
                      setSmsAlerts(!smsAlerts);
                      triggerToast('Notification settings saved.');
                    }
                  }
                ].map((setting) => {
                  const Icon = setting.icon;
                  return (
                    <div
                      key={setting.title}
                      className="py-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-blue-100/80 text-blue-600 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 text-sm">{setting.title}</p>
                          <p className="text-xs text-slate-500">{setting.desc}</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={setting.toggle}
                        className={`w-12 h-6 rounded-full p-1 transition-colors shrink-0 ${
                          setting.enabled ? 'bg-blue-600' : 'bg-slate-300'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-white shadow transition-transform ${
                            setting.enabled ? 'translate-x-6' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-blue-100 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-900 text-sm">Card Security PIN</p>
                  <p className="text-xs text-slate-500">
                    Update your BCrypt-encrypted 4-digit virtual card PIN
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (!hasIssuedCard) {
                      triggerToast('Apply and get approved for a card first.');
                      return;
                    }
                    setPinError('');
                    setShowPinModal(true);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold"
                >
                  <Lock className="w-4 h-4" />
                  {cardActive ? 'Change 4-Digit PIN' : 'Set 4-Digit PIN'}
                </button>
              </div>
            </div>
          </main>
        )}
      </div>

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