import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Code2,
  Mail,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Settings,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import { adminFetch } from '../adminApi';
import { extractApiError, normalizeListResponse } from './MediaLibrary';
import '../AdminModules.css';

interface SiteSettingRecord {
  id?: number;
  key: string;
  value: Record<string, unknown>;
  updated_at?: string;
}

type SettingsTab = 'general' | 'contact' | 'social' | 'notifications' | 'custom';

interface GeneralSettings {
  site_name: string;
  tagline: string;
  legal_name: string;
  copyright_text: string;
  default_language: string;
  maintenance_mode: boolean;
}

interface ContactSettings {
  primary_email: string;
  support_email: string;
  sales_email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  business_hours: string;
}

interface SocialSettings {
  linkedin_url: string;
  twitter_url: string;
  youtube_url: string;
  github_url: string;
  instagram_url: string;
}

interface NotificationSettings {
  notification_email: string;
  demo_request_alerts: boolean;
  contact_inquiry_alerts: boolean;
  career_application_alerts: boolean;
  cloud_enquiry_alerts: boolean;
  weekly_digest: boolean;
}

const DEFAULT_GENERAL: GeneralSettings = {
  site_name: 'Sentr AI',
  tagline: 'Intelligent Monitoring & Enterprise Technology',
  legal_name: 'Sentr AI Technologies Pvt. Ltd.',
  copyright_text: '© 2026 Sentr AI. All rights reserved.',
  default_language: 'en',
  maintenance_mode: false,
};

const DEFAULT_CONTACT: ContactSettings = {
  primary_email: 'info@sentrai.in',
  support_email: 'support@sentrai.in',
  sales_email: 'sales@sentrai.in',
  phone: '+91 8851847821',
  address: 'F2, Sector-8',
  city: 'Noida',
  state: 'Uttar Pradesh',
  country: 'India',
  business_hours: 'Mon–Fri, 9:30 AM – 6:30 PM IST',
};

const DEFAULT_SOCIAL: SocialSettings = {
  linkedin_url: 'https://www.linkedin.com/company/sentr-ai/home/',
  twitter_url: '',
  youtube_url: '',
  github_url: '',
  instagram_url: '',
};

const DEFAULT_NOTIFICATIONS: NotificationSettings = {
  notification_email: 'info@sentrai.in',
  demo_request_alerts: true,
  contact_inquiry_alerts: true,
  career_application_alerts: true,
  cloud_enquiry_alerts: true,
  weekly_digest: false,
};

const RESERVED_KEYS = new Set(['general', 'contact', 'social', 'notifications']);

function mergeDefaults<T extends object>(defaults: T, raw?: Record<string, unknown>): T {
  if (!raw || typeof raw !== 'object') return { ...defaults };
  const result = { ...defaults } as Record<string, unknown>;
  for (const key of Object.keys(defaults)) {
    if (key in raw && raw[key] !== undefined && raw[key] !== null) {
      result[key] = raw[key];
    }
  }
  return result as T;
}

export const SettingsManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [settingsList, setSettingsList] = useState<SiteSettingRecord[]>([]);
  const [existingKeys, setExistingKeys] = useState<Set<string>>(new Set());

  const [general, setGeneral] = useState<GeneralSettings>(DEFAULT_GENERAL);
  const [contact, setContact] = useState<ContactSettings>(DEFAULT_CONTACT);
  const [social, setSocial] = useState<SocialSettings>(DEFAULT_SOCIAL);
  const [notifications, setNotifications] = useState<NotificationSettings>(DEFAULT_NOTIFICATIONS);

  // Custom key-value JSON editor state
  const [customModalOpen, setCustomModalOpen] = useState(false);
  const [editingCustomKey, setEditingCustomKey] = useState<string | null>(null);
  const [customKeyInput, setCustomKeyInput] = useState('');
  const [customJsonText, setCustomJsonText] = useState('{\n  "enabled": true\n}');
  const [customJsonError, setCustomJsonError] = useState<string | null>(null);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminFetch('/api/admin/site-settings/');
      if (!res.ok) throw new Error(await extractApiError(res, 'Failed to load site settings'));
      const list = normalizeListResponse<SiteSettingRecord>(await res.json());
      setSettingsList(list);

      const keys = new Set(list.map((item) => item.key));
      setExistingKeys(keys);

      const byKey = new Map(list.map((item) => [item.key, item.value]));
      setGeneral(mergeDefaults(DEFAULT_GENERAL, byKey.get('general')));
      setContact(mergeDefaults(DEFAULT_CONTACT, byKey.get('contact')));
      setSocial(mergeDefaults(DEFAULT_SOCIAL, byKey.get('social')));
      setNotifications(mergeDefaults(DEFAULT_NOTIFICATIONS, byKey.get('notifications')));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load settings.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  const saveSettingKey = async (key: string, value: Record<string, unknown>, label: string) => {
    setSavingKey(key);
    setError(null);
    setSuccess(null);

    const existsInDb = existingKeys.has(key);
    const url = existsInDb
      ? `/api/admin/site-settings/${encodeURIComponent(key)}/`
      : '/api/admin/site-settings/';
    const method = existsInDb ? 'PUT' : 'POST';

    try {
      const res = await adminFetch(url, {
        method,
        body: JSON.stringify({ key, value }),
      });
      if (!res.ok) {
        throw new Error(await extractApiError(res, `Failed to save ${label}`));
      }
      const saved = (await res.json()) as SiteSettingRecord;
      setExistingKeys((prev) => new Set(prev).add(saved.key));
      setSettingsList((prev) => {
        const idx = prev.findIndex((item) => item.key === saved.key);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = saved;
          return copy;
        }
        return [...prev, saved];
      });
      setSuccess(
        existsInDb
          ? `${label} updated.`
          : `${label} initialized and saved.`
      );
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : `Unable to save ${label}.`);
      return false;
    } finally {
      setSavingKey(null);
    }
  };

  const openCustomEditor = (record?: SiteSettingRecord) => {
    setCustomJsonError(null);
    if (record) {
      setEditingCustomKey(record.key);
      setCustomKeyInput(record.key);
      setCustomJsonText(JSON.stringify(record.value || {}, null, 2));
    } else {
      setEditingCustomKey(null);
      setCustomKeyInput('');
      setCustomJsonText('{\n  "example_flag": true\n}');
    }
    setCustomModalOpen(true);
  };

  const handleCustomJsonChange = (text: string) => {
    setCustomJsonText(text);
    try {
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        setCustomJsonError('Value must be a valid JSON object (e.g. { "key": "value" }).');
      } else {
        setCustomJsonError(null);
      }
    } catch (err) {
      setCustomJsonError(err instanceof Error ? err.message : 'Invalid JSON syntax.');
    }
  };

  const handleSaveCustomKey = async (e: React.FormEvent) => {
    e.preventDefault();
    const key = customKeyInput.trim();
    if (!key) {
      setError('Setting key is required.');
      return;
    }
    let parsedValue: Record<string, unknown>;
    try {
      const raw = JSON.parse(customJsonText);
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        setCustomJsonError('Value must be a JSON object.');
        return;
      }
      parsedValue = raw as Record<string, unknown>;
    } catch {
      setCustomJsonError('Fix JSON syntax errors before saving.');
      return;
    }

    const ok = await saveSettingKey(key, parsedValue, `Setting "${key}"`);
    if (ok) {
      setCustomModalOpen(false);
      // Sync structured panel state if user edited one of the reserved keys via JSON
      if (key === 'general') setGeneral(mergeDefaults(DEFAULT_GENERAL, parsedValue));
      if (key === 'contact') setContact(mergeDefaults(DEFAULT_CONTACT, parsedValue));
      if (key === 'social') setSocial(mergeDefaults(DEFAULT_SOCIAL, parsedValue));
      if (key === 'notifications') setNotifications(mergeDefaults(DEFAULT_NOTIFICATIONS, parsedValue));
    }
  };

  const handleDeleteCustomKey = async (key: string) => {
    if (!window.confirm(`Delete setting key "${key}"?`)) return;
    setError(null);
    setSuccess(null);
    try {
      const res = await adminFetch(`/api/admin/site-settings/${encodeURIComponent(key)}/`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error(await extractApiError(res, 'Failed to delete setting'));
      setSettingsList((prev) => prev.filter((item) => item.key !== key));
      setExistingKeys((prev) => {
        const next = new Set(prev);
        next.delete(key);
        return next;
      });
      setSuccess(`Deleted setting "${key}".`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const customCount = useMemo(
    () => settingsList.filter((item) => !RESERVED_KEYS.has(item.key)).length,
    [settingsList]
  );

  return (
    <div className="admin-module">
      <header className="admin-module-header">
        <div>
          <h1 className="admin-module-title">Global Site Settings</h1>
          <p className="admin-module-subtitle">
            Manage site identity, contact channels, social links, notification preferences, and custom configuration keys.
          </p>
        </div>
        <div className="admin-module-actions">
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={() => void loadSettings()}
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
          {activeTab === 'custom' && (
            <button
              type="button"
              className="admin-btn admin-btn--primary"
              onClick={() => openCustomEditor()}
            >
              <Plus size={15} />
              Add Setting Key
            </button>
          )}
        </div>
      </header>

      {error && (
        <div className="admin-alert admin-alert--error" role="alert">
          <div className="admin-alert-content">
            <AlertCircle size={17} />
            <span>{error}</span>
          </div>
          <button type="button" className="admin-alert-dismiss" onClick={() => setError(null)} aria-label="Dismiss error">
            <X size={16} />
          </button>
        </div>
      )}

      {success && (
        <div className="admin-alert admin-alert--success" role="status">
          <div className="admin-alert-content">
            <CheckCircle2 size={17} />
            <span>{success}</span>
          </div>
          <button type="button" className="admin-alert-dismiss" onClick={() => setSuccess(null)} aria-label="Dismiss message">
            <X size={16} />
          </button>
        </div>
      )}

      <div className="admin-tabs" role="tablist" aria-label="Settings panels">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'general'}
          className={`admin-tab ${activeTab === 'general' ? 'admin-tab--active' : ''}`}
          onClick={() => setActiveTab('general')}
        >
          <Settings size={16} />
          General
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'contact'}
          className={`admin-tab ${activeTab === 'contact' ? 'admin-tab--active' : ''}`}
          onClick={() => setActiveTab('contact')}
        >
          <Mail size={16} />
          Contact
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'social'}
          className={`admin-tab ${activeTab === 'social' ? 'admin-tab--active' : ''}`}
          onClick={() => setActiveTab('social')}
        >
          <Share2 size={16} />
          Social
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'notifications'}
          className={`admin-tab ${activeTab === 'notifications' ? 'admin-tab--active' : ''}`}
          onClick={() => setActiveTab('notifications')}
        >
          <Bell size={16} />
          Notifications
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'custom'}
          className={`admin-tab ${activeTab === 'custom' ? 'admin-tab--active' : ''}`}
          onClick={() => setActiveTab('custom')}
        >
          <Code2 size={16} />
          Custom Keys ({customCount})
        </button>
      </div>

      {loading ? (
        <div className="admin-card">
          <div className="admin-card-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="admin-skeleton" style={{ height: '24px', width: '35%' }} />
            <div className="admin-skeleton" style={{ height: '40px' }} />
            <div className="admin-skeleton" style={{ height: '40px' }} />
          </div>
        </div>
      ) : (
        <>
          {/* GENERAL */}
          {activeTab === 'general' && (
            <form
              className="admin-card"
              onSubmit={(e) => {
                e.preventDefault();
                void saveSettingKey('general', { ...general }, 'General Settings');
              }}
            >
              <div className="admin-card-header">
                <div>
                  <h2 className="admin-card-title">General Brand & Site Settings</h2>
                  <p className="admin-hint" style={{ marginTop: '0.2rem' }}>
                    Stored under key <code>general</code> ·{' '}
                    {existingKeys.has('general') ? 'Saved in database' : 'Not saved yet (will create on save)'}
                  </p>
                </div>
                <span className={`admin-badge ${existingKeys.has('general') ? 'admin-badge--success' : 'admin-badge--muted'}`}>
                  {existingKeys.has('general') ? 'Saved' : 'Defaults'}
                </span>
              </div>
              <div className="admin-card-body">
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label htmlFor="set-site-name" className="admin-label">Site Name</label>
                    <input
                      id="set-site-name"
                      type="text"
                      className="admin-input"
                      value={general.site_name}
                      onChange={(e) => setGeneral((p) => ({ ...p, site_name: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-legal-name" className="admin-label">Legal Entity Name</label>
                    <input
                      id="set-legal-name"
                      type="text"
                      className="admin-input"
                      value={general.legal_name}
                      onChange={(e) => setGeneral((p) => ({ ...p, legal_name: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field admin-field--full">
                    <label htmlFor="set-tagline" className="admin-label">Tagline</label>
                    <input
                      id="set-tagline"
                      type="text"
                      className="admin-input"
                      value={general.tagline}
                      onChange={(e) => setGeneral((p) => ({ ...p, tagline: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-copyright" className="admin-label">Copyright Footer Text</label>
                    <input
                      id="set-copyright"
                      type="text"
                      className="admin-input"
                      value={general.copyright_text}
                      onChange={(e) => setGeneral((p) => ({ ...p, copyright_text: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-lang" className="admin-label">Default Language</label>
                    <input
                      id="set-lang"
                      type="text"
                      className="admin-input"
                      value={general.default_language}
                      onChange={(e) => setGeneral((p) => ({ ...p, default_language: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field admin-field--full">
                    <label className="admin-checkbox-row">
                      <input
                        type="checkbox"
                        checked={general.maintenance_mode}
                        onChange={(e) => setGeneral((p) => ({ ...p, maintenance_mode: e.target.checked }))}
                      />
                      <span className="admin-checkbox-label">Enable Maintenance Mode flag</span>
                    </label>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #e2e8f0' }}>
                  <button type="submit" className="admin-btn admin-btn--primary" disabled={savingKey === 'general'}>
                    <Save size={15} />
                    {savingKey === 'general' ? 'Saving...' : 'Save General Settings'}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* CONTACT */}
          {activeTab === 'contact' && (
            <form
              className="admin-card"
              onSubmit={(e) => {
                e.preventDefault();
                void saveSettingKey('contact', { ...contact }, 'Contact Settings');
              }}
            >
              <div className="admin-card-header">
                <div>
                  <h2 className="admin-card-title">Contact & Office Details</h2>
                  <p className="admin-hint" style={{ marginTop: '0.2rem' }}>
                    Stored under key <code>contact</code> ·{' '}
                    {existingKeys.has('contact') ? 'Saved in database' : 'Not saved yet (will create on save)'}
                  </p>
                </div>
                <span className={`admin-badge ${existingKeys.has('contact') ? 'admin-badge--success' : 'admin-badge--muted'}`}>
                  {existingKeys.has('contact') ? 'Saved' : 'Defaults'}
                </span>
              </div>
              <div className="admin-card-body">
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label htmlFor="set-primary-email" className="admin-label">Primary Email</label>
                    <input
                      id="set-primary-email"
                      type="email"
                      className="admin-input"
                      value={contact.primary_email}
                      onChange={(e) => setContact((p) => ({ ...p, primary_email: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-phone" className="admin-label">Phone Number</label>
                    <input
                      id="set-phone"
                      type="text"
                      className="admin-input"
                      value={contact.phone}
                      onChange={(e) => setContact((p) => ({ ...p, phone: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-support-email" className="admin-label">Support Email</label>
                    <input
                      id="set-support-email"
                      type="email"
                      className="admin-input"
                      value={contact.support_email}
                      onChange={(e) => setContact((p) => ({ ...p, support_email: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-sales-email" className="admin-label">Sales Email</label>
                    <input
                      id="set-sales-email"
                      type="email"
                      className="admin-input"
                      value={contact.sales_email}
                      onChange={(e) => setContact((p) => ({ ...p, sales_email: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field admin-field--full">
                    <label htmlFor="set-address" className="admin-label">Street Address</label>
                    <input
                      id="set-address"
                      type="text"
                      className="admin-input"
                      value={contact.address}
                      onChange={(e) => setContact((p) => ({ ...p, address: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-city" className="admin-label">City</label>
                    <input
                      id="set-city"
                      type="text"
                      className="admin-input"
                      value={contact.city}
                      onChange={(e) => setContact((p) => ({ ...p, city: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-state" className="admin-label">State / Region</label>
                    <input
                      id="set-state"
                      type="text"
                      className="admin-input"
                      value={contact.state}
                      onChange={(e) => setContact((p) => ({ ...p, state: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-country" className="admin-label">Country</label>
                    <input
                      id="set-country"
                      type="text"
                      className="admin-input"
                      value={contact.country}
                      onChange={(e) => setContact((p) => ({ ...p, country: e.target.value }))}
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-hours" className="admin-label">Business Hours</label>
                    <input
                      id="set-hours"
                      type="text"
                      className="admin-input"
                      value={contact.business_hours}
                      onChange={(e) => setContact((p) => ({ ...p, business_hours: e.target.value }))}
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #e2e8f0' }}>
                  <button type="submit" className="admin-btn admin-btn--primary" disabled={savingKey === 'contact'}>
                    <Save size={15} />
                    {savingKey === 'contact' ? 'Saving...' : 'Save Contact Settings'}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* SOCIAL */}
          {activeTab === 'social' && (
            <form
              className="admin-card"
              onSubmit={(e) => {
                e.preventDefault();
                void saveSettingKey('social', { ...social }, 'Social Links');
              }}
            >
              <div className="admin-card-header">
                <div>
                  <h2 className="admin-card-title">Social & External Profiles</h2>
                  <p className="admin-hint" style={{ marginTop: '0.2rem' }}>
                    Stored under key <code>social</code> ·{' '}
                    {existingKeys.has('social') ? 'Saved in database' : 'Not saved yet (will create on save)'}
                  </p>
                </div>
                <span className={`admin-badge ${existingKeys.has('social') ? 'admin-badge--success' : 'admin-badge--muted'}`}>
                  {existingKeys.has('social') ? 'Saved' : 'Defaults'}
                </span>
              </div>
              <div className="admin-card-body">
                <div className="admin-form-grid">
                  <div className="admin-field admin-field--full">
                    <label htmlFor="set-linkedin" className="admin-label">LinkedIn Company URL</label>
                    <input
                      id="set-linkedin"
                      type="url"
                      className="admin-input"
                      value={social.linkedin_url}
                      onChange={(e) => setSocial((p) => ({ ...p, linkedin_url: e.target.value }))}
                      placeholder="https://www.linkedin.com/company/..."
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-twitter" className="admin-label">X (Twitter) URL</label>
                    <input
                      id="set-twitter"
                      type="url"
                      className="admin-input"
                      value={social.twitter_url}
                      onChange={(e) => setSocial((p) => ({ ...p, twitter_url: e.target.value }))}
                      placeholder="https://x.com/..."
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-youtube" className="admin-label">YouTube Channel URL</label>
                    <input
                      id="set-youtube"
                      type="url"
                      className="admin-input"
                      value={social.youtube_url}
                      onChange={(e) => setSocial((p) => ({ ...p, youtube_url: e.target.value }))}
                      placeholder="https://youtube.com/@..."
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-github" className="admin-label">GitHub Organization URL</label>
                    <input
                      id="set-github"
                      type="url"
                      className="admin-input"
                      value={social.github_url}
                      onChange={(e) => setSocial((p) => ({ ...p, github_url: e.target.value }))}
                      placeholder="https://github.com/..."
                    />
                  </div>
                  <div className="admin-field">
                    <label htmlFor="set-instagram" className="admin-label">Instagram URL</label>
                    <input
                      id="set-instagram"
                      type="url"
                      className="admin-input"
                      value={social.instagram_url}
                      onChange={(e) => setSocial((p) => ({ ...p, instagram_url: e.target.value }))}
                      placeholder="https://instagram.com/..."
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #e2e8f0' }}>
                  <button type="submit" className="admin-btn admin-btn--primary" disabled={savingKey === 'social'}>
                    <Save size={15} />
                    {savingKey === 'social' ? 'Saving...' : 'Save Social Links'}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <form
              className="admin-card"
              onSubmit={(e) => {
                e.preventDefault();
                void saveSettingKey('notifications', { ...notifications }, 'Notification Preferences');
              }}
            >
              <div className="admin-card-header">
                <div>
                  <h2 className="admin-card-title">Lead & Recruitment Notification Preferences</h2>
                  <p className="admin-hint" style={{ marginTop: '0.2rem' }}>
                    Stored under key <code>notifications</code> ·{' '}
                    {existingKeys.has('notifications') ? 'Saved in database' : 'Not saved yet (will create on save)'}
                  </p>
                </div>
                <span className={`admin-badge ${existingKeys.has('notifications') ? 'admin-badge--success' : 'admin-badge--muted'}`}>
                  {existingKeys.has('notifications') ? 'Saved' : 'Defaults'}
                </span>
              </div>
              <div className="admin-card-body">
                <div className="admin-form-grid">
                  <div className="admin-field admin-field--full">
                    <label htmlFor="set-notif-email" className="admin-label">Primary Alert Recipient Email</label>
                    <input
                      id="set-notif-email"
                      type="email"
                      className="admin-input"
                      value={notifications.notification_email}
                      onChange={(e) => setNotifications((p) => ({ ...p, notification_email: e.target.value }))}
                    />
                  </div>

                  <div className="admin-field">
                    <label className="admin-checkbox-row">
                      <input
                        type="checkbox"
                        checked={notifications.demo_request_alerts}
                        onChange={(e) => setNotifications((p) => ({ ...p, demo_request_alerts: e.target.checked }))}
                      />
                      <span className="admin-checkbox-label">Aindri Demo Request alerts</span>
                    </label>
                  </div>

                  <div className="admin-field">
                    <label className="admin-checkbox-row">
                      <input
                        type="checkbox"
                        checked={notifications.contact_inquiry_alerts}
                        onChange={(e) => setNotifications((p) => ({ ...p, contact_inquiry_alerts: e.target.checked }))}
                      />
                      <span className="admin-checkbox-label">Contact Inquiry alerts</span>
                    </label>
                  </div>

                  <div className="admin-field">
                    <label className="admin-checkbox-row">
                      <input
                        type="checkbox"
                        checked={notifications.cloud_enquiry_alerts}
                        onChange={(e) => setNotifications((p) => ({ ...p, cloud_enquiry_alerts: e.target.checked }))}
                      />
                      <span className="admin-checkbox-label">Cloud Solution Enquiry alerts</span>
                    </label>
                  </div>

                  <div className="admin-field">
                    <label className="admin-checkbox-row">
                      <input
                        type="checkbox"
                        checked={notifications.career_application_alerts}
                        onChange={(e) => setNotifications((p) => ({ ...p, career_application_alerts: e.target.checked }))}
                      />
                      <span className="admin-checkbox-label">Career Application alerts</span>
                    </label>
                  </div>

                  <div className="admin-field admin-field--full">
                    <label className="admin-checkbox-row">
                      <input
                        type="checkbox"
                        checked={notifications.weekly_digest}
                        onChange={(e) => setNotifications((p) => ({ ...p, weekly_digest: e.target.checked }))}
                      />
                      <span className="admin-checkbox-label">Send weekly admin summary digest</span>
                    </label>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #e2e8f0' }}>
                  <button type="submit" className="admin-btn admin-btn--primary" disabled={savingKey === 'notifications'}>
                    <Save size={15} />
                    {savingKey === 'notifications' ? 'Saving...' : 'Save Notification Settings'}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* CUSTOM KEY-VALUE JSON EDITOR */}
          {activeTab === 'custom' && (
            <div className="admin-card">
              <div className="admin-card-header">
                <div>
                  <h2 className="admin-card-title">All Stored SiteSettings Keys</h2>
                  <p className="admin-hint" style={{ marginTop: '0.2rem' }}>
                    Inspect or edit any setting key as raw JSON, or add custom feature flags and configuration objects.
                  </p>
                </div>
                <button type="button" className="admin-btn admin-btn--primary admin-btn--sm" onClick={() => openCustomEditor()}>
                  <Plus size={14} />
                  New Key
                </button>
              </div>
              <div className="admin-table-wrap">
                <table className="admin-data-table">
                  <thead>
                    <tr>
                      <th>Key</th>
                      <th>JSON Value Preview</th>
                      <th>Updated</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {settingsList.length === 0 ? (
                      <tr>
                        <td colSpan={4}>
                          <div className="admin-empty">
                            <div className="admin-empty-icon"><Code2 size={22} /></div>
                            <p className="admin-empty-title">No settings saved in database yet</p>
                            <p className="admin-empty-desc">
                              Save any structured tab above or create a custom JSON setting key here.
                            </p>
                            <button type="button" className="admin-btn admin-btn--primary admin-btn--sm" onClick={() => openCustomEditor()}>
                              <Plus size={14} />
                              Add Custom Key
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      settingsList.map((item) => {
                        const preview = JSON.stringify(item.value);
                        return (
                          <tr key={item.key}>
                            <td>
                              <code style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.88rem' }}>{item.key}</code>
                              {RESERVED_KEYS.has(item.key) && (
                                <span className="admin-badge admin-badge--info" style={{ marginLeft: '0.5rem' }}>
                                  Core
                                </span>
                              )}
                            </td>
                            <td>
                              <code style={{ fontSize: '0.8rem', color: '#475569', display: 'block', maxWidth: '480px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {preview}
                              </code>
                            </td>
                            <td style={{ color: '#64748b', fontSize: '0.82rem' }}>
                              {item.updated_at ? new Date(item.updated_at).toLocaleDateString() : '—'}
                            </td>
                            <td style={{ textAlign: 'right' }}>
                              <div className="admin-table-actions">
                                <button
                                  type="button"
                                  className="admin-btn admin-btn--secondary admin-btn--sm"
                                  onClick={() => openCustomEditor(item)}
                                >
                                  <Pencil size={13} />
                                  Edit JSON
                                </button>
                                <button
                                  type="button"
                                  className="admin-btn admin-btn--danger admin-btn--sm"
                                  onClick={() => void handleDeleteCustomKey(item.key)}
                                  aria-label={`Delete setting ${item.key}`}
                                >
                                  <Trash2 size={13} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {/* Custom JSON Modal */}
      {customModalOpen && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={editingCustomKey ? `Edit Setting ${editingCustomKey}` : 'Add Custom Setting'}
          onClick={() => setCustomModalOpen(false)}
        >
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">
                {editingCustomKey ? `Edit "${editingCustomKey}"` : 'Add Custom Setting Key'}
              </h2>
              <button
                type="button"
                className="admin-btn admin-btn--ghost admin-btn--sm"
                onClick={() => setCustomModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSaveCustomKey}>
              <div className="admin-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="admin-field">
                  <label htmlFor="custom-setting-key" className="admin-label">Setting Key *</label>
                  <input
                    id="custom-setting-key"
                    type="text"
                    className="admin-input"
                    value={customKeyInput}
                    onChange={(e) => setCustomKeyInput(e.target.value)}
                    disabled={Boolean(editingCustomKey)}
                    placeholder="e.g. announcement_banner, analytics_ids"
                    required
                  />
                </div>

                <div className="admin-field">
                  <div className="admin-label-row">
                    <label htmlFor="custom-setting-json" className="admin-label">JSON Value *</label>
                    <button
                      type="button"
                      className="admin-btn admin-btn--ghost admin-btn--sm"
                      onClick={() => {
                        try {
                          const parsed = JSON.parse(customJsonText);
                          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
                            setCustomJsonText(JSON.stringify(parsed, null, 2));
                            setCustomJsonError(null);
                          }
                        } catch {
                          setCustomJsonError('Fix JSON syntax errors before formatting.');
                        }
                      }}
                    >
                      Format JSON
                    </button>
                  </div>
                  <textarea
                    id="custom-setting-json"
                    className="admin-textarea admin-textarea--mono"
                    rows={10}
                    value={customJsonText}
                    onChange={(e) => handleCustomJsonChange(e.target.value)}
                  />
                  {customJsonError && <p className="admin-hint admin-hint--error">{customJsonError}</p>}
                </div>
              </div>
              <div className="admin-modal-footer">
                <button type="button" className="admin-btn admin-btn--secondary" onClick={() => setCustomModalOpen(false)}>
                  Cancel
                </button>
                <button
                  type="submit"
                  className="admin-btn admin-btn--primary"
                  disabled={Boolean(customJsonError) || savingKey !== null}
                >
                  <Save size={15} />
                  {savingKey ? 'Saving...' : editingCustomKey ? 'Update Setting' : 'Create Setting'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
