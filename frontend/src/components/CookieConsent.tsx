import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  applyCookieConsent,
  getStoredCookieConsent,
  OPEN_COOKIE_SETTINGS_EVENT,
  syncBasicDeviceCookies,
} from '../utils/cookies';
import './CookieConsent.css';

export const CookieConsent: React.FC = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferencesEnabled, setPreferencesEnabled] = useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  useEffect(() => {
    const existing = getStoredCookieConsent();
    if (!existing) {
      const timer = window.setTimeout(() => setIsVisible(true), 450);
      return () => window.clearTimeout(timer);
    }
    setPreferencesEnabled(existing.preferences);
    setAnalyticsEnabled(existing.analytics);
    syncBasicDeviceCookies(location.pathname, existing);
  }, []);

  useEffect(() => {
    syncBasicDeviceCookies(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    const handleOpenSettings = () => {
      const existing = getStoredCookieConsent();
      if (existing) {
        setPreferencesEnabled(existing.preferences);
        setAnalyticsEnabled(existing.analytics);
      }
      setShowSettings(true);
      setIsVisible(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
  }, []);

  const handleAcceptAll = () => {
    applyCookieConsent(true, true, location.pathname);
    setPreferencesEnabled(true);
    setAnalyticsEnabled(true);
    setShowSettings(false);
    setIsVisible(false);
  };

  const handleEssentialOnly = () => {
    applyCookieConsent(false, false, location.pathname);
    setPreferencesEnabled(false);
    setAnalyticsEnabled(false);
    setShowSettings(false);
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    applyCookieConsent(preferencesEnabled, analyticsEnabled, location.pathname);
    setShowSettings(false);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      className="cookie-popup"
      role="dialog"
      aria-modal="false"
      aria-label="Cookie Preferences"
    >
      <div className="cookie-popup__header">
        <div className="cookie-popup__title-row">
          <span className="cookie-popup__icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" />
              <path d="M8.5 8.5v.01" />
              <path d="M16 15.5v.01" />
              <path d="M12 12v.01" />
              <path d="M11 17v.01" />
              <path d="M7 14v.01" />
            </svg>
          </span>
          <h3 className="cookie-popup__title">We Use Cookies</h3>
        </div>
        <div className="cookie-popup__header-actions">
          <button
            type="button"
            className={`cookie-popup__icon-btn ${showSettings ? 'cookie-popup__icon-btn--active' : ''}`}
            onClick={() => setShowSettings((prev) => !prev)}
            aria-label="Cookie settings"
            title="Cookie settings"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>
          {getStoredCookieConsent() && (
            <button
              type="button"
              className="cookie-popup__icon-btn"
              onClick={() => {
                setShowSettings(false);
                setIsVisible(false);
              }}
              aria-label="Close cookie settings"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <p className="cookie-popup__desc">
        We use basic cookies on your device to keep Sentr AI running reliably, remember your preferences, and improve site performance. Read our{' '}
        <Link to="/cookie" className="cookie-popup__link">
          Cookie Policy
        </Link>
        .
      </p>

      {showSettings && (
        <div className="cookie-popup__settings">
          <div className="cookie-popup__option">
            <div>
              <p className="cookie-popup__option-title">Essential Cookies</p>
              <p className="cookie-popup__option-desc">Required for core site functionality and saving your consent.</p>
            </div>
            <span className="cookie-popup__always-on">Always On</span>
          </div>

          <label className="cookie-popup__option cookie-popup__option--toggle">
            <div>
              <p className="cookie-popup__option-title">Device &amp; Preferences</p>
              <p className="cookie-popup__option-desc">Stores basic device viewport and recent navigation preferences.</p>
            </div>
            <input
              type="checkbox"
              className="cookie-popup__checkbox"
              checked={preferencesEnabled}
              onChange={(e) => setPreferencesEnabled(e.target.checked)}
            />
          </label>

          <label className="cookie-popup__option cookie-popup__option--toggle">
            <div>
              <p className="cookie-popup__option-title">Analytics Cookies</p>
              <p className="cookie-popup__option-desc">Helps us understand site usage and improve user experience.</p>
            </div>
            <input
              type="checkbox"
              className="cookie-popup__checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
            />
          </label>
        </div>
      )}

      <div className="cookie-popup__actions">
        <button
          type="button"
          className="cookie-popup__btn cookie-popup__btn--primary"
          onClick={handleAcceptAll}
        >
          Accept All
        </button>
        {showSettings ? (
          <button
            type="button"
            className="cookie-popup__btn cookie-popup__btn--secondary"
            onClick={handleSavePreferences}
          >
            Save Preferences
          </button>
        ) : (
          <button
            type="button"
            className="cookie-popup__btn cookie-popup__btn--secondary"
            onClick={handleEssentialOnly}
          >
            Essential Only
          </button>
        )}
      </div>
    </div>
  );
};
