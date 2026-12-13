import React, { useState, useEffect } from 'react';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import ApplyPage from './pages/ApplyPage';
import ResultPage from './pages/ResultPage';
import DashboardPage from './pages/DashboardPage';

const API_BASE = 'http://localhost:8080';
const STORAGE_KEY = 'cc_pro_session_v3';

const loadSavedSession = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export default function App() {
  const saved = loadSavedSession();

  const [view, setView] = useState(saved?.view || 'landing');
  const [isAuthenticated, setIsAuthenticated] = useState(Boolean(saved?.isAuthenticated));
  const [pendingTier, setPendingTier] = useState(null);

  const [form, setForm] = useState(
    saved?.form || {
      applicantName: '',
      email: '',
      nationalId: '',
      annualIncome: '80000',
      creditScore: '750'
    }
  );

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [applicationResult, setApplicationResult] = useState(saved?.applicationResult || null);
  const [cardActive, setCardActive] = useState(Boolean(saved?.cardActive));

  const [showPinModal, setShowPinModal] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinLoading, setPinLoading] = useState(false);
  const [pinError, setPinError] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  // Strip any '? ' query string from URL if present
  useEffect(() => {
    if (window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  // Persist active user session so user NEVER gets logged out automatically
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          view,
          isAuthenticated,
          form,
          applicationResult,
          cardActive
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [view, isAuthenticated, form, applicationResult, cardActive]);

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4500);
  };

  const getInitials = (name) => {
    if (!name) return 'SK';
    return name
      .trim()
      .split(/\s+/)
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const applyTierPreset = (tier) => {
    if (tier === 'STANDARD') {
      setForm((prev) => ({ ...prev, annualIncome: '35000', creditScore: '650' }));
    } else if (tier === 'PREMIUM') {
      setForm((prev) => ({ ...prev, annualIncome: '85000', creditScore: '760' }));
    }
  };

  const handleLandingApplyClick = (presetTier = null) => {
    setErrorMsg('');
    setPendingTier(presetTier);
    applyTierPreset(presetTier);
    if (!isAuthenticated) {
      setView('login');
    } else {
      setView('dashboard');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenApplyForm = (presetTier = null) => {
    setErrorMsg('');
    applyTierPreset(presetTier || pendingTier);
    setPendingTier(null);
    setView('apply');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    if (view !== 'landing') {
      setView('landing');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAuthSuccess = ({ applicantName, email }) => {
    setForm((prev) => ({
      ...prev,
      applicantName: applicantName || prev.applicantName,
      email: email || prev.email
    }));
    setIsAuthenticated(true);
    setView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    triggerToast(`Welcome to CreditCard Pro, ${applicantName}!`);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPendingTier(null);
    setApplicationResult(null);
    setCardActive(false);
    localStorage.removeItem(STORAGE_KEY);
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitApplication = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const response = await fetch(`${API_BASE}/api/applications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicantName: form.applicantName.trim(),
          email: form.email.trim(),
          nationalId: form.nationalId.trim(),
          annualIncome: Number(form.annualIncome),
          creditScore: Number(form.creditScore)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || 'Application submission failed.');
      }

      const suffix = String(1000 + ((data.cardId || 1) * 4678) % 9000);
      setApplicationResult({
        ...data,
        maskedCardNumber: `**** **** **** ${suffix}`,
        fullDemoNumber: `4532 8910 3412 ${suffix}`,
        expiryDate: '12/28',
        cvv: String(100 + ((data.cardId || 1) * 37) % 899)
      });
      setIsAuthenticated(true);
      setCardActive(false);
      setView('result');
    } catch (err) {
      setErrorMsg(
        err.message ||
          'Unable to connect to Spring Boot backend on http://localhost:8080. Ensure the server is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleActivatePin = async () => {
    setPinError('');

    if (!/^\d{4}$/.test(pinInput)) {
      setPinError('PIN must be exactly 4 numeric digits.');
      return;
    }

    setPinLoading(true);
    try {
      if (applicationResult?.cardId) {
        let response = await fetch(
          `${API_BASE}/api/cards/${applicationResult.cardId}/activate`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pin: pinInput })
          }
        );

        if (response.status === 405) {
          response = await fetch(
            `${API_BASE}/api/cards/${applicationResult.cardId}/activate`,
            {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ pin: pinInput })
            }
          );
        }

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(
            errData.message || errData.error || `Activation failed (HTTP ${response.status})`
          );
        }
      }

      setIsAuthenticated(true);
      setCardActive(true);
      setShowPinModal(false);
      setPinInput('');
      setView('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      triggerToast('Virtual Card Activated! You can now spend and manage your card below.');
    } catch (err) {
      setPinError(err.message || 'Could not activate card.');
    } finally {
      setPinLoading(false);
    }
  };

  const initials = getInitials(form.applicantName);
  const hasApprovedCard = applicationResult?.status === 'APPROVED';

  if (view === 'login') {
    return (
      <LoginPage
        pendingTier={pendingTier}
        onAuthSuccess={handleAuthSuccess}
        onNavigate={setView}
        onScrollSection={scrollToSection}
        onStartApply={handleLandingApplyClick}
      />
    );
  }

  if (view === 'apply') {
    return (
      <ApplyPage
        form={form}
        setForm={setForm}
        initials={initials}
        hasApprovedCard={hasApprovedCard}
        loading={loading}
        errorMsg={errorMsg}
        setErrorMsg={setErrorMsg}
        onSubmitApplication={handleSubmitApplication}
        onNavigate={setView}
        onScrollSection={scrollToSection}
        onStartApply={handleOpenApplyForm}
      />
    );
  }

  if (view === 'result' && applicationResult) {
    return (
      <ResultPage
        applicationResult={applicationResult}
        initials={initials}
        showPinModal={showPinModal}
        setShowPinModal={setShowPinModal}
        pinInput={pinInput}
        setPinInput={setPinInput}
        pinError={pinError}
        setPinError={setPinError}
        pinLoading={pinLoading}
        onActivatePin={handleActivatePin}
        onNavigate={setView}
        onScrollSection={scrollToSection}
        onStartApply={handleOpenApplyForm}
      />
    );
  }

  if (view === 'dashboard') {
    return (
      <DashboardPage
        form={form}
        applicationResult={applicationResult}
        initials={initials}
        cardActive={cardActive}
        toastMsg={toastMsg}
        setToastMsg={setToastMsg}
        triggerToast={triggerToast}
        showPinModal={showPinModal}
        setShowPinModal={setShowPinModal}
        pinInput={pinInput}
        setPinInput={setPinInput}
        pinError={pinError}
        setPinError={setPinError}
        pinLoading={pinLoading}
        onActivatePin={handleActivatePin}
        onOpenApplyForm={handleOpenApplyForm}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <LandingPage
      hasApprovedCard={isAuthenticated || hasApprovedCard}
      onNavigate={setView}
      onScrollSection={scrollToSection}
      onStartApply={handleLandingApplyClick}
    />
  );
}