import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  MessageSquareQuote,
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

interface PageContentRecord {
  id?: number;
  page_identifier: string;
  title: string;
  content_data: Record<string, unknown>;
  updated_at?: string;
}

interface FaqRecord {
  id: number;
  question: string;
  answer: string;
  category: string;
  page_assignment: string;
  display_order: number;
  is_published: boolean;
}

interface TestimonialRecord {
  id: number;
  name: string;
  designation: string;
  company: string;
  testimonial: string;
  photo: number | null;
  photo_details?: MediaItem | null;
  status: boolean;
  display_order: number;
}

type ContentTab = 'pages' | 'faqs' | 'testimonials';

const PRESET_PAGES: Array<{ id: string; label: string }> = [
  { id: 'homepage', label: 'Homepage' },
  { id: 'about', label: 'About Us' },
  { id: 'aindri', label: 'Aindri IMS' },
  { id: 'products', label: 'Products Suite' },
  { id: 'roadmap', label: 'Product Roadmap' },
  { id: 'solutions', label: 'Solutions Overview' },
  { id: 'cloud-solutions', label: 'Cloud Solutions' },
  { id: 'manufacturing', label: 'Manufacturing' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'careers', label: 'Careers' },
  { id: 'partners', label: 'Partners' },
  { id: 'resources', label: 'Resources' },
  { id: 'contact', label: 'Contact Us' },
];

function getStringField(obj: Record<string, unknown>, key: string): string {
  const v = obj[key];
  return typeof v === 'string' ? v : '';
}

export const ContentManager: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ContentTab>('pages');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // =========================
  // PAGES STATE
  // =========================
  const [pages, setPages] = useState<PageContentRecord[]>([]);
  const [pagesLoading, setPagesLoading] = useState(true);
  const [selectedPageId, setSelectedPageId] = useState<string>('homepage');
  const [isNewCustomPage, setIsNewCustomPage] = useState(false);
  const [pageIdentifierInput, setPageIdentifierInput] = useState('homepage');
  const [pageTitleInput, setPageTitleInput] = useState('');
  const [contentJsonText, setContentJsonText] = useState('{\n  "hero_title": "",\n  "hero_subtitle": ""\n}');
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [savingPage, setSavingPage] = useState(false);

  const savedPageMap = useMemo(() => {
    const map = new Map<string, PageContentRecord>();
    for (const p of pages) {
      map.set(p.page_identifier, p);
    }
    return map;
  }, [pages]);

  const allPageEntries = useMemo(() => {
    const presetIds = new Set(PRESET_PAGES.map((p) => p.id));
    const extras = pages
      .filter((p) => !presetIds.has(p.page_identifier))
      .map((p) => ({ id: p.page_identifier, label: p.title || p.page_identifier }));
    return [...PRESET_PAGES, ...extras];
  }, [pages]);

  const parsedContentData = useMemo<Record<string, unknown> | null>(() => {
    try {
      const parsed = JSON.parse(contentJsonText);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
      return null;
    } catch {
      return null;
    }
  }, [contentJsonText]);

  const selectPageForEdit = useCallback(
    (identifier: string, sourceList?: PageContentRecord[]) => {
      const list = sourceList ?? pages;
      const existing = list.find((p) => p.page_identifier === identifier);
      setIsNewCustomPage(false);
      setSelectedPageId(identifier);
      setPageIdentifierInput(identifier);
      setJsonError(null);

      if (existing) {
        setPageTitleInput(existing.title || '');
        setContentJsonText(JSON.stringify(existing.content_data || {}, null, 2));
      } else {
        const preset = PRESET_PAGES.find((p) => p.id === identifier);
        setPageTitleInput(preset ? preset.label : '');
        setContentJsonText(
          JSON.stringify(
            {
              hero_title: '',
              hero_subtitle: '',
              hero_cta_label: '',
              hero_cta_href: '',
              intro_heading: '',
              intro_body: '',
            },
            null,
            2
          )
        );
      }
    },
    [pages]
  );

  const loadPages = useCallback(async () => {
    setPagesLoading(true);
    try {
      const res = await adminFetch('/api/admin/page-content/');
      if (!res.ok) throw new Error(await extractApiError(res, 'Failed to load page content'));
      const list = normalizeListResponse<PageContentRecord>(await res.json());
      setPages(list);
      setSelectedPageId((current) => {
        const target = current || list[0]?.page_identifier || 'homepage';
        const existing = list.find((p) => p.page_identifier === target);
        if (existing) {
          setPageIdentifierInput(existing.page_identifier);
          setPageTitleInput(existing.title || '');
          setContentJsonText(JSON.stringify(existing.content_data || {}, null, 2));
        }
        return target;
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load pages.');
    } finally {
      setPagesLoading(false);
    }
  }, []);

  const updateStructuredField = (fieldKey: string, value: string) => {
    const baseObj: Record<string, unknown> = parsedContentData ? { ...parsedContentData } : {};
    baseObj[fieldKey] = value;
    setContentJsonText(JSON.stringify(baseObj, null, 2));
    setJsonError(null);
  };

  const handleJsonChange = (nextText: string) => {
    setContentJsonText(nextText);
    try {
      const parsed = JSON.parse(nextText);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        setJsonError('content_data must be a JSON object (e.g. { "key": "value" }).');
      } else {
        setJsonError(null);
      }
    } catch (err) {
      setJsonError(err instanceof Error ? err.message : 'Invalid JSON syntax.');
    }
  };

  const handleFormatJson = () => {
    if (!parsedContentData) {
      setJsonError('Fix JSON syntax errors before formatting.');
      return;
    }
    setContentJsonText(JSON.stringify(parsedContentData, null, 2));
    setJsonError(null);
  };

  const handleSavePage = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const identifier = pageIdentifierInput.trim();
    if (!identifier) {
      setError('Page identifier is required.');
      return;
    }
    if (!pageTitleInput.trim()) {
      setError('Page title is required.');
      return;
    }
    if (!parsedContentData) {
      setError('content_data must be a valid JSON object.');
      return;
    }

    setSavingPage(true);
    const existsInDb = savedPageMap.has(identifier);
    const url = existsInDb
      ? `/api/admin/page-content/${encodeURIComponent(identifier)}/`
      : '/api/admin/page-content/';
    const method = existsInDb ? 'PUT' : 'POST';

    try {
      const res = await adminFetch(url, {
        method,
        body: JSON.stringify({
          page_identifier: identifier,
          title: pageTitleInput.trim(),
          content_data: parsedContentData,
        }),
      });
      if (!res.ok) {
        throw new Error(await extractApiError(res, 'Failed to save page content'));
      }
      const saved = (await res.json()) as PageContentRecord;
      setPages((prev) => {
        const idx = prev.findIndex((p) => p.page_identifier === saved.page_identifier);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = saved;
          return copy;
        }
        return [...prev, saved];
      });
      setIsNewCustomPage(false);
      setSelectedPageId(saved.page_identifier);
      setSuccess(
        existsInDb
          ? `Updated page "${saved.page_identifier}".`
          : `Created page "${saved.page_identifier}".`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save page.');
    } finally {
      setSavingPage(false);
    }
  };

  const handleDeletePage = async (identifier: string) => {
    if (!savedPageMap.has(identifier)) return;
    if (!window.confirm(`Delete saved content for "${identifier}"?`)) return;

    setError(null);
    setSuccess(null);
    try {
      const res = await adminFetch(`/api/admin/page-content/${encodeURIComponent(identifier)}/`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        throw new Error(await extractApiError(res, 'Failed to delete page content'));
      }
      const next = pages.filter((p) => p.page_identifier !== identifier);
      setPages(next);
      selectPageForEdit(identifier, next);
      setSuccess(`Deleted saved page "${identifier}".`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  // =========================
  // FAQS STATE
  // =========================
  const [faqs, setFaqs] = useState<FaqRecord[]>([]);
  const [faqsLoading, setFaqsLoading] = useState(true);
  const [faqPageFilter, setFaqPageFilter] = useState('ALL');
  const [faqSearch, setFaqSearch] = useState('');
  const [faqModalOpen, setFaqModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FaqRecord | null>(null);
  const [faqForm, setFaqForm] = useState({
    question: '',
    answer: '',
    category: '',
    page_assignment: 'homepage',
    display_order: 0,
    is_published: true,
  });
  const [savingFaq, setSavingFaq] = useState(false);

  const loadFaqs = useCallback(async (pageAssignmentFilter: string) => {
    setFaqsLoading(true);
    try {
      const qs =
        pageAssignmentFilter !== 'ALL'
          ? `?page_assignment=${encodeURIComponent(pageAssignmentFilter)}`
          : '';
      const res = await adminFetch(`/api/admin/faqs/${qs}`);
      if (!res.ok) throw new Error(await extractApiError(res, 'Failed to load FAQs'));
      setFaqs(normalizeListResponse<FaqRecord>(await res.json()));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load FAQs.');
    } finally {
      setFaqsLoading(false);
    }
  }, []);

  const faqPageOptions = useMemo(() => {
    const base = ['homepage', 'aindri', 'cloud-solutions', 'manufacturing', 'cybersecurity', 'careers', 'general'];
    const dynamic = faqs.map((f) => f.page_assignment).filter(Boolean);
    return Array.from(new Set([...base, ...dynamic]));
  }, [faqs]);

  const visibleFaqs = useMemo(() => {
    return faqs.filter((f) => {
      if (faqPageFilter !== 'ALL' && f.page_assignment !== faqPageFilter) return false;
      if (faqSearch.trim()) {
        const q = faqSearch.toLowerCase();
        return (
          f.question.toLowerCase().includes(q) ||
          f.answer.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [faqs, faqPageFilter, faqSearch]);

  const openFaqModal = (faq?: FaqRecord) => {
    if (faq) {
      setEditingFaq(faq);
      setFaqForm({
        question: faq.question,
        answer: faq.answer,
        category: faq.category || '',
        page_assignment: faq.page_assignment || '',
        display_order: faq.display_order ?? 0,
        is_published: faq.is_published,
      });
    } else {
      setEditingFaq(null);
      setFaqForm({
        question: '',
        answer: '',
        category: '',
        page_assignment: faqPageFilter !== 'ALL' ? faqPageFilter : 'homepage',
        display_order: faqs.length + 1,
        is_published: true,
      });
    }
    setFaqModalOpen(true);
  };

  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqForm.question.trim() || !faqForm.answer.trim()) {
      setError('Question and answer are required.');
      return;
    }
    setSavingFaq(true);
    setError(null);
    setSuccess(null);

    try {
      const url = editingFaq ? `/api/admin/faqs/${editingFaq.id}/` : '/api/admin/faqs/';
      const method = editingFaq ? 'PATCH' : 'POST';
      const res = await adminFetch(url, {
        method,
        body: JSON.stringify({
          ...faqForm,
          question: faqForm.question.trim(),
          answer: faqForm.answer.trim(),
          category: faqForm.category.trim(),
          page_assignment: faqForm.page_assignment.trim(),
          display_order: Number(faqForm.display_order) || 0,
        }),
      });
      if (!res.ok) throw new Error(await extractApiError(res, 'Failed to save FAQ'));
      setFaqModalOpen(false);
      setSuccess(editingFaq ? 'FAQ updated.' : 'FAQ created.');
      await loadFaqs(faqPageFilter);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save FAQ.');
    } finally {
      setSavingFaq(false);
    }
  };

  const handleToggleFaqPublish = async (faq: FaqRecord) => {
    setError(null);
    try {
      const res = await adminFetch(`/api/admin/faqs/${faq.id}/`, {
        method: 'PATCH',
        body: JSON.stringify({ is_published: !faq.is_published }),
      });
      if (!res.ok) throw new Error(await extractApiError(res, 'Failed to update FAQ status'));
      const updated = (await res.json()) as FaqRecord;
      setFaqs((prev) => prev.map((f) => (f.id === updated.id ? updated : f)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update FAQ.');
    }
  };

  const handleDeleteFaq = async (faq: FaqRecord) => {
    if (!window.confirm(`Delete FAQ: "${faq.question}"?`)) return;
    setError(null);
    setSuccess(null);
    try {
      const res = await adminFetch(`/api/admin/faqs/${faq.id}/`, { method: 'DELETE' });
      if (!res.ok) throw new Error(await extractApiError(res, 'Failed to delete FAQ'));
      setFaqs((prev) => prev.filter((f) => f.id !== faq.id));
      setSuccess('FAQ deleted.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  // =========================
  // TESTIMONIALS STATE
  // =========================
  const [testimonials, setTestimonials] = useState<TestimonialRecord[]>([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);
  const [testimonialModalOpen, setTestimonialModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<TestimonialRecord | null>(null);
  const [testimonialForm, setTestimonialForm] = useState({
    name: '',
    designation: '',
    company: '',
    testimonial: '',
    photo: null as number | null,
    status: true,
    display_order: 0,
  });
  const [selectedPhotoItem, setSelectedPhotoItem] = useState<MediaItem | null>(null);
  const [photoPickerOpen, setPhotoPickerOpen] = useState(false);
  const [savingTestimonial, setSavingTestimonial] = useState(false);

  const loadTestimonials = useCallback(async () => {
    setTestimonialsLoading(true);
    try {
      const res = await adminFetch('/api/admin/testimonials/');
      if (!res.ok) throw new Error(await extractApiError(res, 'Failed to load testimonials'));
      setTestimonials(normalizeListResponse<TestimonialRecord>(await res.json()));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load testimonials.');
    } finally {
      setTestimonialsLoading(false);
    }
  }, []);

  const openTestimonialModal = (item?: TestimonialRecord) => {
    if (item) {
      setEditingTestimonial(item);
      setTestimonialForm({
        name: item.name,
        designation: item.designation,
        company: item.company,
        testimonial: item.testimonial,
        photo: item.photo ?? null,
        status: item.status,
        display_order: item.display_order ?? 0,
      });
      setSelectedPhotoItem(item.photo_details || null);
    } else {
      setEditingTestimonial(null);
      setTestimonialForm({
        name: '',
        designation: '',
        company: '',
        testimonial: '',
        photo: null,
        status: true,
        display_order: testimonials.length + 1,
      });
      setSelectedPhotoItem(null);
    }
    setTestimonialModalOpen(true);
  };

  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !testimonialForm.name.trim() ||
      !testimonialForm.designation.trim() ||
      !testimonialForm.company.trim() ||
      !testimonialForm.testimonial.trim()
    ) {
      setError('Name, designation, company, and testimonial quote are required.');
      return;
    }

    setSavingTestimonial(true);
    setError(null);
    setSuccess(null);
    try {
      const url = editingTestimonial
        ? `/api/admin/testimonials/${editingTestimonial.id}/`
        : '/api/admin/testimonials/';
      const method = editingTestimonial ? 'PATCH' : 'POST';
      const res = await adminFetch(url, {
        method,
        body: JSON.stringify({
          name: testimonialForm.name.trim(),
          designation: testimonialForm.designation.trim(),
          company: testimonialForm.company.trim(),
          testimonial: testimonialForm.testimonial.trim(),
          photo: testimonialForm.photo,
          status: testimonialForm.status,
          display_order: Number(testimonialForm.display_order) || 0,
        }),
      });
      if (!res.ok) throw new Error(await extractApiError(res, 'Failed to save testimonial'));
      setTestimonialModalOpen(false);
      setSuccess(editingTestimonial ? 'Testimonial updated.' : 'Testimonial created.');
      await loadTestimonials();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save testimonial.');
    } finally {
      setSavingTestimonial(false);
    }
  };

  const handleToggleTestimonialStatus = async (item: TestimonialRecord) => {
    setError(null);
    try {
      const res = await adminFetch(`/api/admin/testimonials/${item.id}/`, {
        method: 'PATCH',
        body: JSON.stringify({ status: !item.status }),
      });
      if (!res.ok) throw new Error(await extractApiError(res, 'Failed to update status'));
      const updated = (await res.json()) as TestimonialRecord;
      setTestimonials((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update testimonial.');
    }
  };

  const handleDeleteTestimonial = async (item: TestimonialRecord) => {
    if (!window.confirm(`Delete testimonial from "${item.name}"?`)) return;
    setError(null);
    setSuccess(null);
    try {
      const res = await adminFetch(`/api/admin/testimonials/${item.id}/`, { method: 'DELETE' });
      if (!res.ok) throw new Error(await extractApiError(res, 'Failed to delete testimonial'));
      setTestimonials((prev) => prev.filter((t) => t.id !== item.id));
      setSuccess('Testimonial deleted.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  useEffect(() => {
    void loadPages();
    void loadTestimonials();
  }, [loadPages, loadTestimonials]);

  useEffect(() => {
    void loadFaqs(faqPageFilter);
  }, [loadFaqs, faqPageFilter]);

  return (
    <div className="admin-module">
      <header className="admin-module-header">
        <div>
          <h1 className="admin-module-title">Content Management</h1>
          <p className="admin-module-subtitle">
            Manage structured page copy, frequently asked questions, and customer testimonials.
          </p>
        </div>
        <div className="admin-module-actions">
          {activeTab === 'faqs' && (
            <button type="button" className="admin-btn admin-btn--primary" onClick={() => openFaqModal()}>
              <Plus size={15} />
              Add FAQ
            </button>
          )}
          {activeTab === 'testimonials' && (
            <button type="button" className="admin-btn admin-btn--primary" onClick={() => openTestimonialModal()}>
              <Plus size={15} />
              Add Testimonial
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

      <div className="admin-tabs" role="tablist" aria-label="Content sections">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'pages'}
          className={`admin-tab ${activeTab === 'pages' ? 'admin-tab--active' : ''}`}
          onClick={() => setActiveTab('pages')}
        >
          <FileText size={16} />
          Pages ({pages.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'faqs'}
          className={`admin-tab ${activeTab === 'faqs' ? 'admin-tab--active' : ''}`}
          onClick={() => setActiveTab('faqs')}
        >
          <HelpCircle size={16} />
          FAQs ({faqs.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'testimonials'}
          className={`admin-tab ${activeTab === 'testimonials' ? 'admin-tab--active' : ''}`}
          onClick={() => setActiveTab('testimonials')}
        >
          <MessageSquareQuote size={16} />
          Testimonials ({testimonials.length})
        </button>
      </div>

      {/* ========================= PAGES SUB-TAB ========================= */}
      {activeTab === 'pages' && (
        <div className="admin-split">
          <aside className="admin-card">
            <div className="admin-card-header">
              <h2 className="admin-card-title">Page Identifiers</h2>
              <button
                type="button"
                className="admin-btn admin-btn--secondary admin-btn--sm"
                onClick={() => {
                  setIsNewCustomPage(true);
                  setSelectedPageId('');
                  setPageIdentifierInput('');
                  setPageTitleInput('');
                  setContentJsonText('{\n  "hero_title": "",\n  "hero_subtitle": ""\n}');
                  setJsonError(null);
                }}
              >
                <Plus size={14} />
                New
              </button>
            </div>
            <div className="admin-list-nav">
              {pagesLoading ? (
                <div style={{ padding: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="admin-skeleton" style={{ height: '34px' }} />
                  ))}
                </div>
              ) : (
                allPageEntries.map((entry) => {
                  const isSaved = savedPageMap.has(entry.id);
                  const isActive = !isNewCustomPage && selectedPageId === entry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      className={`admin-list-nav-item ${isActive ? 'admin-list-nav-item--active' : ''}`}
                      onClick={() => selectPageForEdit(entry.id)}
                    >
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {entry.label}
                      </span>
                      <span className={`admin-badge ${isSaved ? 'admin-badge--success' : 'admin-badge--muted'}`}>
                        {isSaved ? 'Saved' : 'Draft'}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </aside>

          <section className="admin-card">
            <div className="admin-card-header">
              <div>
                <h2 className="admin-card-title">
                  {isNewCustomPage
                    ? 'Create Custom Page Content'
                    : savedPageMap.has(selectedPageId)
                    ? `Edit "${selectedPageId}"`
                    : `Initialize "${selectedPageId}"`}
                </h2>
                <p className="admin-hint" style={{ marginTop: '0.2rem' }}>
                  {savedPageMap.has(pageIdentifierInput.trim())
                    ? 'Record exists in database — saving will update via PUT.'
                    : 'Not yet in database — saving will create via POST.'}
                </p>
              </div>
              <div className="admin-module-actions">
                {savedPageMap.has(pageIdentifierInput.trim()) && (
                  <button
                    type="button"
                    className="admin-btn admin-btn--danger admin-btn--sm"
                    onClick={() => void handleDeletePage(pageIdentifierInput.trim())}
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                )}
              </div>
            </div>

            <form onSubmit={handleSavePage} className="admin-card-body">
              <div className="admin-form-grid">
                <div className="admin-field">
                  <label htmlFor="page-identifier" className="admin-label">Page Identifier *</label>
                  <input
                    id="page-identifier"
                    type="text"
                    className="admin-input"
                    value={pageIdentifierInput}
                    onChange={(e) => setPageIdentifierInput(e.target.value)}
                    disabled={!isNewCustomPage && savedPageMap.has(selectedPageId)}
                    placeholder="e.g. homepage, aindri, about"
                    required
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="page-title" className="admin-label">Page Title *</label>
                  <input
                    id="page-title"
                    type="text"
                    className="admin-input"
                    value={pageTitleInput}
                    onChange={(e) => setPageTitleInput(e.target.value)}
                    placeholder="e.g. Sentr AI Homepage"
                    required
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="page-hero-title" className="admin-label">Hero Headline</label>
                  <input
                    id="page-hero-title"
                    type="text"
                    className="admin-input"
                    value={parsedContentData ? getStringField(parsedContentData, 'hero_title') : ''}
                    onChange={(e) => updateStructuredField('hero_title', e.target.value)}
                    placeholder="Primary hero headline"
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="page-hero-cta-label" className="admin-label">Hero CTA Label</label>
                  <input
                    id="page-hero-cta-label"
                    type="text"
                    className="admin-input"
                    value={parsedContentData ? getStringField(parsedContentData, 'hero_cta_label') : ''}
                    onChange={(e) => updateStructuredField('hero_cta_label', e.target.value)}
                    placeholder="e.g. Request Demo"
                  />
                </div>

                <div className="admin-field admin-field--full">
                  <label htmlFor="page-hero-subtitle" className="admin-label">Hero Subtitle</label>
                  <textarea
                    id="page-hero-subtitle"
                    className="admin-textarea"
                    rows={2}
                    value={parsedContentData ? getStringField(parsedContentData, 'hero_subtitle') : ''}
                    onChange={(e) => updateStructuredField('hero_subtitle', e.target.value)}
                    placeholder="Supporting subheading beneath the hero title"
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="page-hero-cta-href" className="admin-label">Hero CTA Path</label>
                  <input
                    id="page-hero-cta-href"
                    type="text"
                    className="admin-input"
                    value={parsedContentData ? getStringField(parsedContentData, 'hero_cta_href') : ''}
                    onChange={(e) => updateStructuredField('hero_cta_href', e.target.value)}
                    placeholder="/company/contact"
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="page-intro-heading" className="admin-label">Intro Section Heading</label>
                  <input
                    id="page-intro-heading"
                    type="text"
                    className="admin-input"
                    value={parsedContentData ? getStringField(parsedContentData, 'intro_heading') : ''}
                    onChange={(e) => updateStructuredField('intro_heading', e.target.value)}
                    placeholder="Overview section heading"
                  />
                </div>

                <div className="admin-field admin-field--full">
                  <label htmlFor="page-intro-body" className="admin-label">Intro Section Copy</label>
                  <textarea
                    id="page-intro-body"
                    className="admin-textarea"
                    rows={3}
                    value={parsedContentData ? getStringField(parsedContentData, 'intro_body') : ''}
                    onChange={(e) => updateStructuredField('intro_body', e.target.value)}
                    placeholder="Main overview paragraph..."
                  />
                </div>

                <div className="admin-field admin-field--full">
                  <div className="admin-label-row">
                    <label htmlFor="page-content-json" className="admin-label">
                      Structured JSON (`content_data`) *
                    </label>
                    <button
                      type="button"
                      className="admin-btn admin-btn--ghost admin-btn--sm"
                      onClick={handleFormatJson}
                    >
                      Format JSON
                    </button>
                  </div>
                  <textarea
                    id="page-content-json"
                    className="admin-textarea admin-textarea--mono"
                    rows={10}
                    value={contentJsonText}
                    onChange={(e) => handleJsonChange(e.target.value)}
                  />
                  {jsonError ? (
                    <p className="admin-hint admin-hint--error">{jsonError}</p>
                  ) : (
                    <p className="admin-hint">
                      Structured fields above stay synchronized with this JSON payload. Add custom keys directly here.
                    </p>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #e2e8f0' }}>
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary"
                  onClick={() => void loadPages()}
                >
                  <RefreshCw size={15} />
                  Reload
                </button>
                <button
                  type="submit"
                  className="admin-btn admin-btn--primary"
                  disabled={savingPage || Boolean(jsonError)}
                >
                  <Save size={15} />
                  {savingPage
                    ? 'Saving...'
                    : savedPageMap.has(pageIdentifierInput.trim())
                    ? 'Update Page'
                    : 'Create Page'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* ========================= FAQS SUB-TAB ========================= */}
      {activeTab === 'faqs' && (
        <div className="admin-card">
          <div className="admin-toolbar">
            <div className="admin-toolbar-filters">
              <label htmlFor="faq-page-filter" className="admin-label" style={{ marginRight: '0.25rem' }}>
                Page:
              </label>
              <select
                id="faq-page-filter"
                className="admin-select"
                style={{ width: 'auto', minWidth: '180px' }}
                value={faqPageFilter}
                onChange={(e) => setFaqPageFilter(e.target.value)}
              >
                <option value="ALL">All Pages</option>
                {faqPageOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-search-wrap">
              <span className="admin-search-icon"><Search size={15} /></span>
              <input
                type="text"
                aria-label="Search FAQs"
                className="admin-search-input"
                placeholder="Search questions or categories..."
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Question</th>
                  <th>Page Assignment</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {faqsLoading ? (
                  <tr>
                    <td colSpan={6} style={{ padding: '2.5rem', textAlign: 'center', color: '#64748b' }}>
                      Loading FAQs...
                    </td>
                  </tr>
                ) : visibleFaqs.length === 0 ? (
                  <tr>
                    <td colSpan={6}>
                      <div className="admin-empty">
                        <div className="admin-empty-icon"><HelpCircle size={22} /></div>
                        <p className="admin-empty-title">No FAQs found</p>
                        <p className="admin-empty-desc">
                          {faqPageFilter !== 'ALL' || faqSearch
                            ? 'Adjust your page filter or search query.'
                            : 'Create your first FAQ item to display on Sentr AI product and solution pages.'}
                        </p>
                        <button type="button" className="admin-btn admin-btn--primary admin-btn--sm" onClick={() => openFaqModal()}>
                          <Plus size={14} />
                          Add FAQ
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  visibleFaqs.map((faq) => (
                    <tr key={faq.id}>
                      <td style={{ fontWeight: 600, color: '#64748b', width: '70px' }}>#{faq.display_order}</td>
                      <td>
                        <div style={{ fontWeight: 600, color: '#0f172a', marginBottom: '0.2rem' }}>{faq.question}</div>
                        <div style={{ fontSize: '0.8rem', color: '#64748b', maxWidth: '460px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {faq.answer}
                        </div>
                      </td>
                      <td>
                        {faq.page_assignment ? (
                          <span className="admin-badge admin-badge--info">{faq.page_assignment}</span>
                        ) : (
                          <span className="admin-hint">Unassigned</span>
                        )}
                      </td>
                      <td style={{ color: '#475569' }}>{faq.category || '—'}</td>
                      <td>
                        <button
                          type="button"
                          onClick={() => void handleToggleFaqPublish(faq)}
                          className={`admin-badge ${faq.is_published ? 'admin-badge--success' : 'admin-badge--muted'}`}
                          style={{ border: 'none', cursor: 'pointer' }}
                          title="Click to toggle published state"
                        >
                          {faq.is_published ? 'Published' : 'Hidden'}
                        </button>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="admin-table-actions">
                          <button
                            type="button"
                            className="admin-btn admin-btn--secondary admin-btn--sm"
                            onClick={() => openFaqModal(faq)}
                          >
                            <Pencil size={13} />
                            Edit
                          </button>
                          <button
                            type="button"
                            className="admin-btn admin-btn--danger admin-btn--sm"
                            onClick={() => void handleDeleteFaq(faq)}
                            aria-label={`Delete FAQ ${faq.question}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================= TESTIMONIALS SUB-TAB ========================= */}
      {activeTab === 'testimonials' && (
        <div className="admin-card">
          <div className="admin-table-wrap">
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Author</th>
                  <th>Quote</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {testimonialsLoading ? (
                  <tr>
                    <td colSpan={5} style={{ padding: '2.5rem', textAlign: 'center', color: '#64748b' }}>
                      Loading testimonials...
                    </td>
                  </tr>
                ) : testimonials.length === 0 ? (
                  <tr>
                    <td colSpan={5}>
                      <div className="admin-empty">
                        <div className="admin-empty-icon"><MessageSquareQuote size={22} /></div>
                        <p className="admin-empty-title">No testimonials yet</p>
                        <p className="admin-empty-desc">Add customer quotes and optionally attach a portrait from Media Library.</p>
                        <button type="button" className="admin-btn admin-btn--primary admin-btn--sm" onClick={() => openTestimonialModal()}>
                          <Plus size={14} />
                          Add Testimonial
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  testimonials.map((item) => {
                    const photoSrc = item.photo_details ? resolveMediaSrc(getMediaPath(item.photo_details)) : '';
                    return (
                      <tr key={item.id}>
                        <td style={{ fontWeight: 600, color: '#64748b', width: '70px' }}>#{item.display_order}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div
                              style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: '#eff6ff',
                                color: '#2563eb',
                                overflow: 'hidden',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 700,
                                fontSize: '0.85rem',
                                flexShrink: 0,
                                border: '1px solid #e2e8f0',
                              }}
                            >
                              {photoSrc ? (
                                <img
                                  src={photoSrc}
                                  alt={item.name}
                                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                              ) : (
                                item.name.slice(0, 2).toUpperCase()
                              )}
                            </div>
                            <div>
                              <div style={{ fontWeight: 600, color: '#0f172a' }}>{item.name}</div>
                              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                                {item.designation}, {item.company}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div style={{ maxWidth: '420px', color: '#334155', fontSize: '0.85rem', lineHeight: 1.45 }}>
                            “{item.testimonial.length > 140 ? `${item.testimonial.slice(0, 140)}…` : item.testimonial}”
                          </div>
                        </td>
                        <td>
                          <button
                            type="button"
                            onClick={() => void handleToggleTestimonialStatus(item)}
                            className={`admin-badge ${item.status ? 'admin-badge--success' : 'admin-badge--muted'}`}
                            style={{ border: 'none', cursor: 'pointer' }}
                            title="Click to toggle visibility"
                          >
                            {item.status ? 'Active' : 'Hidden'}
                          </button>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <div className="admin-table-actions">
                            <button
                              type="button"
                              className="admin-btn admin-btn--secondary admin-btn--sm"
                              onClick={() => openTestimonialModal(item)}
                            >
                              <Pencil size={13} />
                              Edit
                            </button>
                            <button
                              type="button"
                              className="admin-btn admin-btn--danger admin-btn--sm"
                              onClick={() => void handleDeleteTestimonial(item)}
                              aria-label={`Delete testimonial from ${item.name}`}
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

      {/* ========================= FAQ MODAL ========================= */}
      {faqModalOpen && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={editingFaq ? 'Edit FAQ' : 'Add FAQ'}
          onClick={() => setFaqModalOpen(false)}
        >
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">{editingFaq ? 'Edit FAQ' : 'Add New FAQ'}</h2>
              <button
                type="button"
                className="admin-btn admin-btn--ghost admin-btn--sm"
                onClick={() => setFaqModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSaveFaq}>
              <div className="admin-modal-body">
                <div className="admin-form-grid">
                  <div className="admin-field admin-field--full">
                    <label htmlFor="faq-question" className="admin-label">Question *</label>
                    <input
                      id="faq-question"
                      type="text"
                      className="admin-input"
                      value={faqForm.question}
                      onChange={(e) => setFaqForm((p) => ({ ...p, question: e.target.value }))}
                      placeholder="e.g. How does Aindri integrate with existing CCTV cameras?"
                      required
                    />
                  </div>

                  <div className="admin-field admin-field--full">
                    <label htmlFor="faq-answer" className="admin-label">Answer *</label>
                    <textarea
                      id="faq-answer"
                      className="admin-textarea"
                      rows={4}
                      value={faqForm.answer}
                      onChange={(e) => setFaqForm((p) => ({ ...p, answer: e.target.value }))}
                      placeholder="Provide a concise, accurate answer..."
                      required
                    />
                  </div>

                  <div className="admin-field">
                    <label htmlFor="faq-page" className="admin-label">Page Assignment</label>
                    <input
                      id="faq-page"
                      type="text"
                      list="faq-page-presets"
                      className="admin-input"
                      value={faqForm.page_assignment}
                      onChange={(e) => setFaqForm((p) => ({ ...p, page_assignment: e.target.value }))}
                      placeholder="e.g. homepage, aindri, cloud-solutions"
                    />
                    <datalist id="faq-page-presets">
                      {faqPageOptions.map((opt) => (
                        <option key={opt} value={opt} />
                      ))}
                    </datalist>
                  </div>

                  <div className="admin-field">
                    <label htmlFor="faq-category" className="admin-label">Category</label>
                    <input
                      id="faq-category"
                      type="text"
                      className="admin-input"
                      value={faqForm.category}
                      onChange={(e) => setFaqForm((p) => ({ ...p, category: e.target.value }))}
                      placeholder="e.g. Deployment, Security, Pricing"
                    />
                  </div>

                  <div className="admin-field">
                    <label htmlFor="faq-order" className="admin-label">Display Order</label>
                    <input
                      id="faq-order"
                      type="number"
                      className="admin-input"
                      value={faqForm.display_order}
                      onChange={(e) => setFaqForm((p) => ({ ...p, display_order: Number(e.target.value) }))}
                    />
                  </div>

                  <div className="admin-field" style={{ justifyContent: 'flex-end' }}>
                    <label className="admin-checkbox-row">
                      <input
                        type="checkbox"
                        checked={faqForm.is_published}
                        onChange={(e) => setFaqForm((p) => ({ ...p, is_published: e.target.checked }))}
                      />
                      <span className="admin-checkbox-label">Published on site</span>
                    </label>
                  </div>
                </div>
              </div>
              <div className="admin-modal-footer">
                <button type="button" className="admin-btn admin-btn--secondary" onClick={() => setFaqModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn--primary" disabled={savingFaq}>
                  {savingFaq ? 'Saving...' : editingFaq ? 'Update FAQ' : 'Create FAQ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================= TESTIMONIAL MODAL ========================= */}
      {testimonialModalOpen && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={editingTestimonial ? 'Edit Testimonial' : 'Add Testimonial'}
          onClick={() => setTestimonialModalOpen(false)}
        >
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">
                {editingTestimonial ? 'Edit Testimonial' : 'Add New Testimonial'}
              </h2>
              <button
                type="button"
                className="admin-btn admin-btn--ghost admin-btn--sm"
                onClick={() => setTestimonialModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSaveTestimonial}>
              <div className="admin-modal-body">
                <div className="admin-form-grid">
                  <div className="admin-field">
                    <label htmlFor="test-name" className="admin-label">Author Name *</label>
                    <input
                      id="test-name"
                      type="text"
                      className="admin-input"
                      value={testimonialForm.name}
                      onChange={(e) => setTestimonialForm((p) => ({ ...p, name: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="admin-field">
                    <label htmlFor="test-designation" className="admin-label">Designation *</label>
                    <input
                      id="test-designation"
                      type="text"
                      className="admin-input"
                      value={testimonialForm.designation}
                      onChange={(e) => setTestimonialForm((p) => ({ ...p, designation: e.target.value }))}
                      placeholder="e.g. VP Operations"
                      required
                    />
                  </div>

                  <div className="admin-field">
                    <label htmlFor="test-company" className="admin-label">Company *</label>
                    <input
                      id="test-company"
                      type="text"
                      className="admin-input"
                      value={testimonialForm.company}
                      onChange={(e) => setTestimonialForm((p) => ({ ...p, company: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="admin-field">
                    <label htmlFor="test-order" className="admin-label">Display Order</label>
                    <input
                      id="test-order"
                      type="number"
                      className="admin-input"
                      value={testimonialForm.display_order}
                      onChange={(e) =>
                        setTestimonialForm((p) => ({ ...p, display_order: Number(e.target.value) }))
                      }
                    />
                  </div>

                  <div className="admin-field admin-field--full">
                    <label htmlFor="test-quote" className="admin-label">Testimonial Quote *</label>
                    <textarea
                      id="test-quote"
                      className="admin-textarea"
                      rows={4}
                      value={testimonialForm.testimonial}
                      onChange={(e) => setTestimonialForm((p) => ({ ...p, testimonial: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="admin-field admin-field--full">
                    <span className="admin-label">Author Photo (Optional)</span>
                    <div className="admin-media-picker-box">
                      <div className="admin-media-picker-thumb">
                        {selectedPhotoItem ? (
                          <img
                            src={resolveMediaSrc(getMediaPath(selectedPhotoItem))}
                            alt={selectedPhotoItem.alt_text || selectedPhotoItem.title}
                          />
                        ) : (
                          <ImageIcon size={20} />
                        )}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#0f172a' }}>
                          {selectedPhotoItem ? selectedPhotoItem.title : 'No photo selected'}
                        </div>
                        <div className="admin-hint">
                          {selectedPhotoItem
                            ? getMediaPath(selectedPhotoItem)
                            : 'Choose an image from the Media Library.'}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button
                          type="button"
                          className="admin-btn admin-btn--secondary admin-btn--sm"
                          onClick={() => setPhotoPickerOpen(true)}
                        >
                          Choose Image
                        </button>
                        {testimonialForm.photo !== null && (
                          <button
                            type="button"
                            className="admin-btn admin-btn--ghost admin-btn--sm"
                            onClick={() => {
                              setTestimonialForm((p) => ({ ...p, photo: null }));
                              setSelectedPhotoItem(null);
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
                        checked={testimonialForm.status}
                        onChange={(e) => setTestimonialForm((p) => ({ ...p, status: e.target.checked }))}
                      />
                      <span className="admin-checkbox-label">Active (visible on website)</span>
                    </label>
                  </div>
                </div>
              </div>
              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary"
                  onClick={() => setTestimonialModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn--primary" disabled={savingTestimonial}>
                  {savingTestimonial ? 'Saving...' : editingTestimonial ? 'Update Testimonial' : 'Create Testimonial'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <MediaPickerModal
        isOpen={photoPickerOpen}
        onClose={() => setPhotoPickerOpen(false)}
        selectedId={testimonialForm.photo}
        imagesOnly
        title="Select Testimonial Photo"
        onSelect={(media) => {
          setTestimonialForm((p) => ({ ...p, photo: media.id }));
          setSelectedPhotoItem(media);
        }}
      />
    </div>
  );
};
