import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CloseIcon, ShieldCheckIcon } from '../common/Icons';
import './CookieBanner.css';

const COOKIE_STORAGE_KEY = 'mauryan_cookie_consent_v1';

export const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [analyticsConsent, setAnalyticsConsent] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!saved) {
      // Delay display slightly for smooth entrance
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      try {
        const parsed = JSON.parse(saved);
        setAnalyticsConsent(!!parsed.analytics);
      } catch {
        // ignore error
      }
    }
  }, []);

  const handleAcceptAll = () => {
    const consent = { essential: true, analytics: true, timestamp: new Date().toISOString() };
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(consent));
    setAnalyticsConsent(true);
    setIsVisible(false);
    setIsModalOpen(false);
  };

  const handleRejectNonEssential = () => {
    const consent = { essential: true, analytics: false, timestamp: new Date().toISOString() };
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(consent));
    setAnalyticsConsent(false);
    setIsVisible(false);
    setIsModalOpen(false);
  };

  const handleSavePreferences = () => {
    const consent = { essential: true, analytics: analyticsConsent, timestamp: new Date().toISOString() };
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(consent));
    setIsVisible(false);
    setIsModalOpen(false);
  };

  if (!isVisible && !isModalOpen) return null;

  return (
    <>
      {/* Floating Cookie Banner */}
      {isVisible && !isModalOpen && (
        <div className="cookie-banner-wrapper" role="region" aria-label="Cookie consent banner">
          <div className="cookie-banner-card">
            <div className="cookie-banner-content">
              <div className="cookie-banner-icon" aria-hidden="true">
                <ShieldCheckIcon size={22} />
              </div>
              <div className="cookie-banner-text">
                <p>
                  We use cookies to make our Website work properly and understand how it's used. You can accept all cookies, reject non-essential ones, or manage your preferences. See our{' '}
                  <Link to="/legal/cookie-policy" className="cookie-policy-link">
                    Cookie Policy
                  </Link>{' '}
                  for details.
                </p>
              </div>
            </div>

            <div className="cookie-banner-actions">
              <button
                type="button"
                className="cookie-btn cookie-btn-accept"
                onClick={handleAcceptAll}
              >
                Accept All
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn-reject"
                onClick={handleRejectNonEssential}
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn-manage"
                onClick={() => setIsModalOpen(true)}
              >
                Manage Preferences
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Granular Cookie Preferences Modal */}
      {isModalOpen && (
        <div
          className="cookie-modal-backdrop"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
        >
          <div className="cookie-modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cookie-modal-header">
              <div>
                <span className="eyebrow-badge">Privacy Center</span>
                <h3 id="cookie-modal-title" className="cookie-modal-title">Cookie Preferences</h3>
              </div>
              <button
                type="button"
                className="cookie-modal-close"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close cookie preferences"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <div className="cookie-modal-body">
              <p className="cookie-modal-desc">
                We believe in full transparency. Customize which cookies you allow us to set during your visit.
              </p>

              {/* Category 1: Essential */}
              <div className="cookie-category-item">
                <div className="cookie-category-info">
                  <div className="cookie-category-title-row">
                    <h4>Essential Cookies</h4>
                    <span className="cookie-badge-always-on">Always Active</span>
                  </div>
                  <p>
                    Required for basic site navigation, security, and remembering your consent preferences. The site cannot function without these.
                  </p>
                </div>
              </div>

              {/* Category 2: Analytics */}
              <div className="cookie-category-item">
                <div className="cookie-category-info">
                  <div className="cookie-category-title-row">
                    <h4>Analytics &amp; Performance Cookies</h4>
                    <label className="cookie-switch" htmlFor="analytics-toggle">
                      <input
                        id="analytics-toggle"
                        type="checkbox"
                        checked={analyticsConsent}
                        onChange={(e) => setAnalyticsConsent(e.target.checked)}
                      />
                      <span className="cookie-slider"></span>
                    </label>
                  </div>
                  <p>
                    Help us understand how visitors interact with our content anonymously (e.g. popular case studies, load speeds) so we can refine user experience.
                  </p>
                </div>
              </div>
            </div>

            <div className="cookie-modal-footer">
              <button
                type="button"
                className="cookie-btn cookie-btn-reject"
                onClick={handleRejectNonEssential}
              >
                Reject Optional
              </button>
              <button
                type="button"
                className="cookie-btn cookie-btn-accept"
                onClick={handleSavePreferences}
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
