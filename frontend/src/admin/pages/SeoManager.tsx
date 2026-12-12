import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  EyeOff,
  Globe,
  Image as ImageIcon,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { adminFetch } from '../adminApi';
import {
  extractApiError,
  getMediaPath,
  MediaPickerModal,
  normalizeListResponse,
  resolveMediaSrc,
  type MediaItem,
} from './MediaLibrary';
import '../AdminModules.css';

export type SeoTargetType =
  | 'page'
  | 'blog'
  | 'job'
  | 'product'
  | 'solution'
  | 'industry'
  | 'resource';

interface SeoRecord {
  id: number;
  target_type: SeoTargetType;
  target_id: string;
  seo_title: string;
  meta_description: string;
  canonical_url: string;
  og_title: string;
  og_description: string;
  og_image: number | null;
  og_image_details?: MediaItem | null;
  noindex: boolean;
  updated_at?: string;
}

const TARGET_TYPES: Array<{ value: SeoTargetType; label: string }> = [
  { value: 'page', label: 'Page' },
  { value: 'product', label: 'Product' },
  { value: 'solution', label: 'Solution' },
  { value: 'industry', label: 'Industry' },
  { value: 'resource', label: 'Resource' },
  { value: 'blog', label: 'Blog' },
  { value: 'job', label: 'Job' },
];

const QUICK_PICKS: Record<SeoTargetType, string[]> = {
  page: [
    '/',
    '/products',
    '/products/aindri',
    '/products/roadmap',
    '/solutions',
    '/cloud-solutions',
    '/resources',
    '/company/about',
    '/company/partners',
    '/company/careers',
    '/company/contact',
    '/blog',
  ],
  product: ['aindri', 'manufapp'],
  solution: [
    'ai',
    'iot',
    'enterprise-it',
    'cybersecurity',
    'hardware',
    'managed-services',
    'digital-workplace',
    'data-analytics',
  ],
  industry: [
    'manufacturing',
    'hospitality-healthcare',
    'industrial-operations',
    'logistics-warehousing',
    'automotive',
    'pharmaceuticals',
    'financial-services',
  ],
  resource: [
    'aindri-platform-overview',
    'smart-factory-mes-guide',
    'cloud-migration-checklist',
    'edr-xdr-security-guide',
    'siliconindia-feature-2026',
  ],
  blog: [],
  job: [],
};

function buildSuggestedCanonical(targetType: SeoTargetType, targetId: string): string {
  const clean = targetId.trim();
  if (!clean) return 'https://sentrai.in/';
  if (clean.startsWith('/')) {
    return `https://sentrai.in${clean === '/' ? '/' : clean.replace(/\/+$/, '')}`;
  }
  switch (targetType) {
    case 'product':
      return `https://sentrai.in/products/${clean}`;
    case 'solution':
      return `https://sentrai.in/solutions/${clean}`;
    case 'industry':
      return `https://sentrai.in/industries/${clean}`;
    case 'resource':
      return `https://sentrai.in/resources/${clean}`;
    case 'blog':
      return `https://sentrai.in/blog/${clean}`;
    case 'job':
      return `https://sentrai.in/company/careers`;
    default:
      return `https://sentrai.in/${clean}`;
  }
}

export const SeoManager: React.FC = () => {
  const [records, setRecords] = useState<SeoRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState<'ALL' | SeoTargetType>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Editor state
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<SeoRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [ogPickerOpen, setOgPickerOpen] = useState(false);
  const [selectedOgImage, setSelectedOgImage] = useState<MediaItem | null>(null);

  const [form, setForm] = useState({
    target_type: 'page' as SeoTargetType,
    target_id: '/',
    seo_title: '',
    meta_description: '',
    canonical_url: '',
    og_title: '',
    og_description: '',
    og_image: null as number | null,
    noindex: false,
  });

  const loadSeoRecords = useCallback(async (type: 'ALL' | SeoTargetType, search: string) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (type !== 'ALL') params.set('target_type', type);
      if (search.trim()) params.set('search', search.trim());
      const qs = params.toString();
      const res = await adminFetch(`/api/admin/seo/${qs ? `?${qs}` : ''}`);
      if (!res.ok) throw new Error(await extractApiError(res, 'Failed to load SEO metadata'));
      setRecords(normalizeListResponse<SeoRecord>(await res.json()));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch SEO entries.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadSeoRecords(typeFilter, searchQuery);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [loadSeoRecords, typeFilter, searchQuery]);

  const openEditor = (record?: SeoRecord) => {
    setError(null);
    if (record) {
      setEditingRecord(record);
      setForm({
        target_type: record.target_type,
        target_id: record.target_id,
        seo_title: record.seo_title || '',
        meta_description: record.meta_description || '',
        canonical_url: record.canonical_url || '',
        og_title: record.og_title || '',
        og_description: record.og_description || '',
        og_image: record.og_image ?? null,
        noindex: Boolean(record.noindex),
      });
      setSelectedOgImage(record.og_image_details || null);
    } else {
      setEditingRecord(null);
      setForm({
        target_type: typeFilter === 'ALL' ? 'page' : typeFilter,
        target_id: typeFilter === 'ALL' || typeFilter === 'page' ? '/' : '',
        seo_title: '',
        meta_description: '',
        canonical_url: '',
        og_title: '',
        og_description: '',
        og_image: null,
        noindex: false,
      });
      setSelectedOgImage(null);
    }
    setEditorOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!form.target_id.trim()) {
      setError('Target ID / route path is required.');
      return;
    }

    setSaving(true);
    try {
      const url = editingRecord ? `/api/admin/seo/${editingRecord.id}/` : '/api/admin/seo/';
      const method = editingRecord ? 'PATCH' : 'POST';
      const payload = {
        target_type: form.target_type,
        target_id: form.target_id.trim(),
        seo_title: form.seo_title.trim(),
        meta_description: form.meta_description.trim(),
        canonical_url: form.canonical_url.trim(),
        og_title: form.og_title.trim(),
        og_description: form.og_description.trim(),
        og_image: form.og_image,
        noindex: form.noindex,
      };

      const res = await adminFetch(url, {
        method,
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        throw new Error(await extractApiError(res, 'Failed to save SEO entry'));
      }
      setEditorOpen(false);
      setSuccess(editingRecord ? 'SEO entry updated.' : 'SEO entry created.');
      await loadSeoRecords(typeFilter, searchQuery);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save SEO entry.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (record: SeoRecord) => {
    if (!window.confirm(`Delete SEO configuration for "${record.target_type}: ${record.target_id}"?`)) {
      return;
    }
    setError(null);
    setSuccess(null);
    try {
      const res = await adminFetch(`/api/admin/seo/${record.id}/`, { method: 'DELETE' });
      if (!res.ok) throw new Error(await extractApiError(res, 'Failed to delete SEO entry'));
      setRecords((prev) => prev.filter((r) => r.id !== record.id));
      setSuccess(`Deleted SEO entry for "${record.target_id}".`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const visibleRecords = useMemo(() => {
    return records.filter((rec) => {
      if (typeFilter !== 'ALL' && rec.target_type !== typeFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          rec.target_id.toLowerCase().includes(q) ||
          rec.seo_title.toLowerCase().includes(q) ||
          rec.meta_description.toLowerCase().includes(q) ||
          rec.canonical_url.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [records, typeFilter, searchQuery]);

  // Live preview computed values
  const previewTitle = form.seo_title.trim() || 'Sentr AI — Intelligent Monitoring & Enterprise Technology';
  const previewDesc =
    form.meta_description.trim() ||
    'AI-powered intelligent monitoring, cloud infrastructure, cybersecurity, and industrial automation solutions by Sentr AI.';
  const previewUrl =
    form.canonical_url.trim() || buildSuggestedCanonical(form.target_type, form.target_id);
  const previewOgTitle = form.og_title.trim() || previewTitle;
  const previewOgDesc = form.og_description.trim() || previewDesc;
  const previewOgImg = selectedOgImage ? resolveMediaSrc(getMediaPath(selectedOgImage)) : '';

  const titleLen = form.seo_title.length;
  const descLen = form.meta_description.length;

  return (
    <div className="admin-module">
      <header className="admin-module-header">
        <div>
          <h1 className="admin-module-title">SEO & Open Graph Manager</h1>
          <p className="admin-module-subtitle">
            Configure page titles, meta descriptions, canonical URLs, social share cards, and crawler directives.
          </p>
        </div>
        <div className="admin-module-actions">
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={() => void loadSeoRecords(typeFilter, searchQuery)}
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
          <button type="button" className="admin-btn admin-btn--primary" onClick={() => openEditor()}>
            <Plus size={15} />
            Add SEO Entry
          </button>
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

      {/* Main List Card */}
      <div className="admin-card">
        <div className="admin-toolbar">
          <div className="admin-toolbar-filters">
            <label htmlFor="seo-type-filter" className="admin-label">Target Type:</label>
            <select
              id="seo-type-filter"
              className="admin-select"
              style={{ width: 'auto', minWidth: '160px' }}
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as 'ALL' | SeoTargetType)}
            >
              <option value="ALL">All Types</option>
              {TARGET_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="admin-search-wrap">
            <span className="admin-search-icon"><Search size={15} /></span>
            <input
              type="text"
              aria-label="Search SEO entries"
              className="admin-search-input"
              placeholder="Search route, title, canonical..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-data-table">
            <thead>
              <tr>
                <th>Target</th>
                <th>SEO Title & Description</th>
                <th>OG Image</th>
                <th>Indexing</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} style={{ padding: '2.5rem', textAlign: 'center', color: '#64748b' }}>
                    Loading SEO configurations...
                  </td>
                </tr>
              ) : visibleRecords.length === 0 ? (
                <tr>
                  <td colSpan={5}>
                    <div className="admin-empty">
                      <div className="admin-empty-icon"><Globe size={22} /></div>
                      <p className="admin-empty-title">No SEO entries found</p>
                      <p className="admin-empty-desc">
                        {typeFilter !== 'ALL' || searchQuery
                          ? 'No records match your current filter.'
                          : 'Create custom SEO overrides and SERP previews for any Sentr AI route or blog.'}
                      </p>
                      <button type="button" className="admin-btn admin-btn--primary admin-btn--sm" onClick={() => openEditor()}>
                        <Plus size={14} />
                        Add SEO Entry
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                visibleRecords.map((rec) => {
                  const ogThumb = rec.og_image_details ? resolveMediaSrc(getMediaPath(rec.og_image_details)) : '';
                  return (
                    <tr key={rec.id}>
                      <td>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', alignItems: 'flex-start' }}>
                          <span className="admin-badge admin-badge--info" style={{ textTransform: 'capitalize' }}>
                            {rec.target_type}
                          </span>
                          <code style={{ fontSize: '0.82rem', color: '#0f172a', fontWeight: 600 }}>
                            {rec.target_id}
                          </code>
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, color: '#0f172a', marginBottom: '0.2rem' }}>
                          {rec.seo_title || <span style={{ color: '#94a3b8', fontWeight: 400 }}>No custom title</span>}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: '#64748b', maxWidth: '420px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {rec.meta_description || 'No meta description'}
                        </div>
                        {rec.canonical_url && (
                          <div style={{ fontSize: '0.75rem', color: '#2563eb', marginTop: '0.15rem' }}>
                            {rec.canonical_url}
                          </div>
                        )}
                      </td>
                      <td>
                        {ogThumb ? (
                          <img
                            src={ogThumb}
                            alt={rec.og_image_details?.alt_text || 'OG preview'}
                            style={{ width: '56px', height: '36px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #e2e8f0' }}
                          />
                        ) : (
                          <span className="admin-hint">Default</span>
                        )}
                      </td>
                      <td>
                        {rec.noindex ? (
                          <span className="admin-badge admin-badge--warning">
                            <EyeOff size={12} />
                            noindex
                          </span>
                        ) : (
                          <span className="admin-badge admin-badge--success">Indexed</span>
                        )}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="admin-table-actions">
                          <button
                            type="button"
                            className="admin-btn admin-btn--secondary admin-btn--sm"
                            onClick={() => openEditor(rec)}
                          >
                            <Pencil size={13} />
                            Edit
                          </button>
                          <button
                            type="button"
                            className="admin-btn admin-btn--danger admin-btn--sm"
                            onClick={() => void handleDelete(rec)}
                            aria-label={`Delete SEO entry ${rec.target_id}`}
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

      {/* Create / Edit SEO Modal with Live SERP Preview */}
      {editorOpen && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={editingRecord ? 'Edit SEO Entry' : 'Add SEO Entry'}
          onClick={() => setEditorOpen(false)}
        >
          <div className="admin-modal admin-modal--lg" style={{ maxWidth: '1040px' }} onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">
                {editingRecord ? `Edit SEO: ${editingRecord.target_id}` : 'Create SEO Entry'}
              </h2>
              <button
                type="button"
                className="admin-btn admin-btn--ghost admin-btn--sm"
                onClick={() => setEditorOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', flex: 1 }}>
              <div className="admin-modal-body">
                <div className="admin-split admin-split--wide">
                  {/* Left: Form Inputs */}
                  <div className="admin-form-grid">
                    <div className="admin-field">
                      <label htmlFor="seo-target-type" className="admin-label">Target Type *</label>
                      <select
                        id="seo-target-type"
                        className="admin-select"
                        value={form.target_type}
                        onChange={(e) => {
                          const nextType = e.target.value as SeoTargetType;
                          const picks = QUICK_PICKS[nextType];
                          setForm((p) => ({
                            ...p,
                            target_type: nextType,
                            target_id: editingRecord ? p.target_id : picks[0] || '',
                          }));
                        }}
                      >
                        {TARGET_TYPES.map((t) => (
                          <option key={t.value} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="admin-field">
                      <label htmlFor="seo-target-id" className="admin-label">Target ID / Route *</label>
                      <input
                        id="seo-target-id"
                        type="text"
                        className="admin-input"
                        value={form.target_id}
                        onChange={(e) => setForm((p) => ({ ...p, target_id: e.target.value }))}
                        placeholder="e.g. /products/aindri or aindri"
                        required
                      />
                    </div>

                    {QUICK_PICKS[form.target_type].length > 0 && (
                      <div className="admin-field admin-field--full">
                        <span className="admin-hint">Route Quick-Picks:</span>
                        <div className="admin-chip-row">
                          {QUICK_PICKS[form.target_type].map((pick) => (
                            <button
                              key={pick}
                              type="button"
                              className={`admin-chip ${form.target_id === pick ? 'admin-chip--active' : ''}`}
                              onClick={() => setForm((p) => ({ ...p, target_id: pick }))}
                            >
                              {pick}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="admin-field admin-field--full">
                      <div className="admin-label-row">
                        <label htmlFor="seo-title" className="admin-label">SEO Title</label>
                        <span className={`admin-char-count ${titleLen > 60 ? 'admin-char-count--warn' : titleLen > 0 ? 'admin-char-count--ok' : ''}`}>
                          {titleLen} / 60 chars
                        </span>
                      </div>
                      <input
                        id="seo-title"
                        type="text"
                        className="admin-input"
                        maxLength={255}
                        value={form.seo_title}
                        onChange={(e) => setForm((p) => ({ ...p, seo_title: e.target.value }))}
                        placeholder="e.g. Aindri IMS — Intelligent Monitoring System | Sentr AI"
                      />
                    </div>

                    <div className="admin-field admin-field--full">
                      <div className="admin-label-row">
                        <label htmlFor="seo-meta-desc" className="admin-label">Meta Description</label>
                        <span className={`admin-char-count ${descLen > 160 ? 'admin-char-count--warn' : descLen >= 120 ? 'admin-char-count--ok' : ''}`}>
                          {descLen} / 160 chars
                        </span>
                      </div>
                      <textarea
                        id="seo-meta-desc"
                        className="admin-textarea"
                        rows={3}
                        value={form.meta_description}
                        onChange={(e) => setForm((p) => ({ ...p, meta_description: e.target.value }))}
                        placeholder="Compelling summary for search snippets (120–160 characters ideal)"
                      />
                    </div>

                    <div className="admin-field admin-field--full">
                      <div className="admin-label-row">
                        <label htmlFor="seo-canonical" className="admin-label">Canonical URL</label>
                        <button
                          type="button"
                          className="admin-btn admin-btn--ghost admin-btn--sm"
                          onClick={() =>
                            setForm((p) => ({
                              ...p,
                              canonical_url: buildSuggestedCanonical(p.target_type, p.target_id),
                            }))
                          }
                        >
                          Auto-fill sentrai.in URL
                        </button>
                      </div>
                      <input
                        id="seo-canonical"
                        type="url"
                        className="admin-input"
                        value={form.canonical_url}
                        onChange={(e) => setForm((p) => ({ ...p, canonical_url: e.target.value }))}
                        placeholder="https://sentrai.in/products/aindri"
                      />
                    </div>

                    <div className="admin-field admin-field--full">
                      <label htmlFor="seo-og-title" className="admin-label">Open Graph Title (Social Share)</label>
                      <input
                        id="seo-og-title"
                        type="text"
                        className="admin-input"
                        maxLength={255}
                        value={form.og_title}
                        onChange={(e) => setForm((p) => ({ ...p, og_title: e.target.value }))}
                        placeholder="Defaults to SEO Title if left blank"
                      />
                    </div>

                    <div className="admin-field admin-field--full">
                      <label htmlFor="seo-og-desc" className="admin-label">Open Graph Description</label>
                      <textarea
                        id="seo-og-desc"
                        className="admin-textarea"
                        rows={2}
                        value={form.og_description}
                        onChange={(e) => setForm((p) => ({ ...p, og_description: e.target.value }))}
                        placeholder="Defaults to Meta Description if left blank"
                      />
                    </div>

                    <div className="admin-field admin-field--full">
                      <span className="admin-label">Open Graph Image (`og:image`)</span>
                      <div className="admin-media-picker-box">
                        <div className="admin-media-picker-thumb">
                          {previewOgImg ? (
                            <img src={previewOgImg} alt={selectedOgImage?.alt_text || 'OG image'} />
                          ) : (
                            <ImageIcon size={20} />
                          )}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 600, fontSize: '0.86rem', color: '#0f172a' }}>
                            {selectedOgImage ? selectedOgImage.title : 'No OG image selected'}
                          </div>
                          <div className="admin-hint">
                            {selectedOgImage ? getMediaPath(selectedOgImage) : 'Recommended 1200×630 image from Media Library'}
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.45rem' }}>
                          <button
                            type="button"
                            className="admin-btn admin-btn--secondary admin-btn--sm"
                            onClick={() => setOgPickerOpen(true)}
                          >
                            Pick Image
                          </button>
                          {form.og_image !== null && (
                            <button
                              type="button"
                              className="admin-btn admin-btn--ghost admin-btn--sm"
                              onClick={() => {
                                setForm((p) => ({ ...p, og_image: null }));
                                setSelectedOgImage(null);
                              }}
                            >
                              Clear
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="admin-field admin-field--full">
                      <label className="admin-checkbox-row">
                        <input
                          type="checkbox"
                          checked={form.noindex}
                          onChange={(e) => setForm((p) => ({ ...p, noindex: e.target.checked }))}
                        />
                        <span className="admin-checkbox-label">
                          Exclude from search engines (`noindex`)
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Right: Live SERP & Social Preview */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span className="admin-label">Google SERP Preview</span>
                        {form.noindex && (
                          <span className="admin-badge admin-badge--warning">
                            <EyeOff size={12} />
                            noindex active
                          </span>
                        )}
                      </div>
                      <div className="serp-preview">
                        <div className="serp-site-row">
                          <span className="serp-favicon">S</span>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#0f172a' }}>Sentr AI</div>
                            <div className="serp-url">{previewUrl}</div>
                          </div>
                        </div>
                        <h3 className="serp-title">
                          {previewTitle.length > 62 ? `${previewTitle.slice(0, 62)}…` : previewTitle}
                        </h3>
                        <p className="serp-desc">
                          {previewDesc.length > 160 ? `${previewDesc.slice(0, 160)}…` : previewDesc}
                        </p>
                      </div>
                    </div>

                    <div>
                      <div className="admin-label" style={{ marginBottom: '0.5rem' }}>Social Share Card (OG)</div>
                      <div className="og-preview">
                        <div className="og-preview-img">
                          {previewOgImg ? (
                            <img src={previewOgImg} alt={previewOgTitle} />
                          ) : (
                            <span>No OG image selected (default site card)</span>
                          )}
                        </div>
                        <div className="og-preview-body">
                          <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: '#64748b', fontWeight: 600, marginBottom: '0.2rem' }}>
                            sentrai.in
                          </div>
                          <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.25rem' }}>
                            {previewOgTitle}
                          </div>
                          <div style={{ fontSize: '0.82rem', color: '#475569', lineHeight: 1.4 }}>
                            {previewOgDesc.length > 120 ? `${previewOgDesc.slice(0, 120)}…` : previewOgDesc}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="admin-modal-footer">
                <button type="button" className="admin-btn admin-btn--secondary" onClick={() => setEditorOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn--primary" disabled={saving}>
                  <Save size={15} />
                  {saving ? 'Saving...' : editingRecord ? 'Update SEO Entry' : 'Create SEO Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <MediaPickerModal
        isOpen={ogPickerOpen}
        onClose={() => setOgPickerOpen(false)}
        selectedId={form.og_image}
        imagesOnly
        title="Select Open Graph Image"
        onSelect={(media) => {
          setForm((p) => ({ ...p, og_image: media.id }));
          setSelectedOgImage(media);
        }}
      />
    </div>
  );
};
