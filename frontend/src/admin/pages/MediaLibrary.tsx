import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Film,
  Image as ImageIcon,
  Pencil,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { adminFetch } from '../adminApi';
import '../AdminModules.css';

export interface MediaItem {
  id: number;
  title: string;
  file: string;
  file_url?: string;
  file_name?: string;
  file_size?: number;
  file_type?: 'image' | 'video' | 'document' | 'other';
  alt_text: string;
  caption: string;
  uploaded_at: string;
  uploaded_by?: {
    id: number;
    username: string;
    first_name?: string;
    last_name?: string;
  } | null;
}

type MediaFilterType = 'all' | 'image' | 'video' | 'document';

const MAX_UPLOAD_BYTES = 25 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'pdf', 'mp4', 'webm']);

export function getMediaPath(item: Partial<MediaItem> | null | undefined): string {
  if (!item) return '';
  return item.file_url || item.file || '';
}

export function resolveMediaSrc(rawUrl: string | null | undefined): string {
  if (!rawUrl) return '';
  if (/^https?:\/\//i.test(rawUrl) || rawUrl.startsWith('data:') || rawUrl.startsWith('blob:')) {
    return rawUrl;
  }
  const base = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
  const normalized = rawUrl.startsWith('/') ? rawUrl : `/${rawUrl}`;
  return base ? `${base}${normalized}` : normalized;
}

export function inferMediaType(item: Partial<MediaItem>): 'image' | 'video' | 'document' | 'other' {
  if (item.file_type && ['image', 'video', 'document', 'other'].includes(item.file_type)) {
    return item.file_type;
  }
  const path = getMediaPath(item).toLowerCase().split('?')[0];
  if (/\.(jpg|jpeg|png|webp|gif|svg)$/.test(path)) return 'image';
  if (/\.(mp4|webm|mov)$/.test(path)) return 'video';
  if (/\.pdf$/.test(path)) return 'document';
  return 'other';
}

function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export async function extractApiError(res: Response, fallback: string): Promise<string> {
  try {
    const data = await res.json();
    if (typeof data?.detail === 'string') return data.detail;
    if (typeof data?.error === 'string') return data.error;
    if (Array.isArray(data?.non_field_errors) && data.non_field_errors.length > 0) {
      return String(data.non_field_errors[0]);
    }
    if (data && typeof data === 'object') {
      const entries = Object.entries(data);
      if (entries.length > 0) {
        const [field, msgs] = entries[0];
        const msg = Array.isArray(msgs) ? msgs[0] : msgs;
        return `${field}: ${String(msg)}`;
      }
    }
  } catch {
    // ignore non-JSON body
  }
  return `${fallback} (HTTP ${res.status})`;
}

export function normalizeListResponse<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === 'object' && Array.isArray((data as { results?: unknown }).results)) {
    return (data as { results: T[] }).results;
  }
  return [];
}

interface MediaPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (media: MediaItem) => void;
  selectedId?: number | null;
  imagesOnly?: boolean;
  title?: string;
}

export const MediaPickerModal: React.FC<MediaPickerModalProps> = ({
  isOpen,
  onClose,
  onSelect,
  selectedId,
  imagesOnly = true,
  title = 'Select Media Asset',
}) => {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    setLoading(true);
    setError(null);
    const query = imagesOnly ? '?type=image' : '';
    adminFetch(`/api/admin/media/${query}`)
      .then(async (res) => {
        if (!res.ok) throw new Error(await extractApiError(res, 'Failed to load media'));
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        const list = normalizeListResponse<MediaItem>(data);
        setItems(imagesOnly ? list.filter((m) => inferMediaType(m) === 'image') : list);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load media library.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isOpen, imagesOnly]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.alt_text.toLowerCase().includes(q) ||
        (item.file_name || '').toLowerCase().includes(q)
    );
  }, [items, search]);

  if (!isOpen) return null;

  return (
    <div className="admin-modal-backdrop" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="admin-modal admin-modal--lg" onClick={(e) => e.stopPropagation()}>
        <div className="admin-modal-header">
          <h2 className="admin-modal-title">{title}</h2>
          <button type="button" className="admin-btn admin-btn--ghost admin-btn--sm" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>
        <div className="admin-modal-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <div className="admin-search-wrap" style={{ flex: 1, minWidth: '220px' }}>
              <span className="admin-search-icon"><Search size={15} /></span>
              <input
                type="text"
                className="admin-search-input"
                placeholder="Search media by title or alt text..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <span className="admin-hint">{filtered.length} asset{filtered.length === 1 ? '' : 's'}</span>
          </div>

          {error && (
            <div className="admin-alert admin-alert--error" role="alert">
              <div className="admin-alert-content"><AlertCircle size={16} />{error}</div>
            </div>
          )}

          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem' }}>
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="admin-skeleton" style={{ height: '160px', borderRadius: '10px' }} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="admin-empty">
              <div className="admin-empty-icon"><ImageIcon size={22} /></div>
              <p className="admin-empty-title">No matching media found</p>
              <p className="admin-empty-desc">Upload images in the Media Library first, or clear your search filter.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))', gap: '0.9rem' }}>
              {filtered.map((item) => {
                const isSelected = selectedId === item.id;
                const mediaType = inferMediaType(item);
                const src = resolveMediaSrc(getMediaPath(item));
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelect(item);
                      onClose();
                    }}
                    className={`admin-media-card ${isSelected ? 'admin-media-card--selected' : ''}`}
                    style={{ textAlign: 'left', padding: 0, cursor: 'pointer' }}
                  >
                    <div className="admin-media-thumb" style={{ height: '120px' }}>
                      {mediaType === 'image' ? (
                        <img src={src} alt={item.alt_text || item.title} loading="lazy" />
                      ) : (
                        <FileText size={28} color="#64748b" />
                      )}
                    </div>
                    <div className="admin-media-meta">
                      <p className="admin-media-title">{item.title}</p>
                      <p className="admin-media-sub">{item.alt_text || item.file_name || getMediaPath(item)}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <div className="admin-modal-footer">
          <button type="button" className="admin-btn admin-btn--secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export const MediaLibrary: React.FC = () => {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [typeFilter, setTypeFilter] = useState<MediaFilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Edit metadata modal state
  const [editingItem, setEditingItem] = useState<MediaItem | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editAltText, setEditAltText] = useState('');
  const [editCaption, setEditCaption] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);

  // Delete confirmation state
  const [deletingItem, setDeletingItem] = useState<MediaItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchMedia = useCallback(async (filter: MediaFilterType, search: string) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filter !== 'all') params.set('type', filter);
      if (search.trim()) params.set('search', search.trim());
      const qs = params.toString();
      const res = await adminFetch(`/api/admin/media/${qs ? `?${qs}` : ''}`);
      if (!res.ok) {
        throw new Error(await extractApiError(res, 'Failed to load media assets'));
      }
      const data = await res.json();
      setItems(normalizeListResponse<MediaItem>(data));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch media library.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchMedia(typeFilter, searchQuery);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [fetchMedia, typeFilter, searchQuery]);

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError(null);
    setSuccess(null);

    const files = Array.from(fileList);
    for (const file of files) {
      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      if (!ALLOWED_EXTENSIONS.has(ext)) {
        setError(`"${file.name}" has unsupported format. Allowed: jpg, jpeg, png, webp, pdf, mp4, webm.`);
        return;
      }
      if (file.size > MAX_UPLOAD_BYTES) {
        setError(`"${file.name}" exceeds the 25 MB upload limit.`);
        return;
      }
    }

    setUploading(true);
    let uploadedCount = 0;
    try {
      for (const file of files) {
        const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ').trim() || file.name;
        const formData = new FormData();
        formData.append('title', cleanTitle);
        formData.append('file', file);
        formData.append('alt_text', cleanTitle);

        const res = await adminFetch('/api/admin/media/', {
          method: 'POST',
          body: formData,
        });

        if (!res.ok) {
          throw new Error(await extractApiError(res, `Failed to upload ${file.name}`));
        }
        uploadedCount += 1;
      }

      setSuccess(`Uploaded ${uploadedCount} file${uploadedCount === 1 ? '' : 's'} successfully.`);
      await fetchMedia(typeFilter, searchQuery);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const openEditModal = (item: MediaItem) => {
    setEditingItem(item);
    setEditTitle(item.title || '');
    setEditAltText(item.alt_text || '');
    setEditCaption(item.caption || '');
  };

  const handleSaveMetadata = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    if (!editTitle.trim()) {
      setError('Title is required.');
      return;
    }

    setSavingEdit(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await adminFetch(`/api/admin/media/${editingItem.id}/`, {
        method: 'PATCH',
        body: JSON.stringify({
          title: editTitle.trim(),
          alt_text: editAltText.trim(),
          caption: editCaption.trim(),
        }),
      });
      if (!res.ok) {
        throw new Error(await extractApiError(res, 'Failed to update media metadata'));
      }
      const updated = (await res.json()) as MediaItem;
      setItems((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
      setEditingItem(null);
      setSuccess('Media metadata updated.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save metadata.');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingItem) return;
    setDeleting(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await adminFetch(`/api/admin/media/${deletingItem.id}/`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        throw new Error(await extractApiError(res, 'Failed to delete media asset'));
      }
      setItems((prev) => prev.filter((m) => m.id !== deletingItem.id));
      setSuccess(`Deleted "${deletingItem.title}".`);
      setDeletingItem(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setDeleting(false);
    }
  };

  const handleCopyUrl = async (item: MediaItem) => {
    const url = getMediaPath(item);
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === item.id ? null : prev));
      }, 2000);
    } catch {
      setError(`Copy failed. Asset URL: ${url}`);
    }
  };

  // Client-side guard in addition to backend query params
  const visibleItems = useMemo(() => {
    return items.filter((item) => {
      const t = inferMediaType(item);
      if (typeFilter !== 'all' && t !== typeFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          item.title.toLowerCase().includes(q) ||
          item.alt_text.toLowerCase().includes(q) ||
          (item.file_name || '').toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });
  }, [items, typeFilter, searchQuery]);

  return (
    <div className="admin-module">
      <header className="admin-module-header">
        <div>
          <h1 className="admin-module-title">Media Library</h1>
          <p className="admin-module-subtitle">
            Upload, organize, and manage images, videos, and PDF documents used across Sentr AI.
          </p>
        </div>
        <div className="admin-module-actions">
          <button
            type="button"
            className="admin-btn admin-btn--secondary"
            onClick={() => void fetchMedia(typeFilter, searchQuery)}
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            <Upload size={15} />
            {uploading ? 'Uploading...' : 'Upload Files'}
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

      {/* Dropzone */}
      <div
        className={`admin-dropzone ${dragActive ? 'admin-dropzone--active' : ''}`}
        role="button"
        tabIndex={0}
        aria-label="Upload files by clicking or dragging and dropping"
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          void handleFilesSelected(e.dataTransfer.files);
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".jpg,.jpeg,.png,.webp,.pdf,.mp4,.webm,image/jpeg,image/png,image/webp,application/pdf,video/mp4,video/webm"
          style={{ display: 'none' }}
          onChange={(e) => void handleFilesSelected(e.target.files)}
        />
        <div className="admin-dropzone-icon">
          <Upload size={22} />
        </div>
        <p style={{ margin: '0 0 0.25rem 0', fontWeight: 600, color: '#0f172a', fontSize: '0.95rem' }}>
          {uploading ? 'Uploading files to media storage...' : 'Drop files here or click to browse'}
        </p>
        <p className="admin-hint">
          Supports JPG, PNG, WebP, MP4, WebM, and PDF up to 25 MB per file
        </p>
      </div>

      {/* Main Card */}
      <div className="admin-card">
        <div className="admin-toolbar">
          <div className="admin-segmented" role="tablist" aria-label="Filter media by type">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'image', label: 'Images' },
                { id: 'video', label: 'Videos' },
                { id: 'document', label: 'Documents' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={typeFilter === tab.id}
                className={`admin-segmented-btn ${typeFilter === tab.id ? 'admin-segmented-btn--active' : ''}`}
                onClick={() => setTypeFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="admin-search-wrap">
            <span className="admin-search-icon">
              <Search size={15} />
            </span>
            <input
              type="text"
              aria-label="Search media"
              className="admin-search-input"
              placeholder="Search title or alt text..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="admin-media-grid">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div key={idx} className="admin-media-card" style={{ padding: '0.85rem' }}>
                <div className="admin-skeleton" style={{ height: '130px', marginBottom: '0.75rem' }} />
                <div className="admin-skeleton" style={{ height: '14px', width: '70%', marginBottom: '0.4rem' }} />
                <div className="admin-skeleton" style={{ height: '12px', width: '45%' }} />
              </div>
            ))}
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="admin-empty">
            <div className="admin-empty-icon">
              <ImageIcon size={24} />
            </div>
            <p className="admin-empty-title">No media assets found</p>
            <p className="admin-empty-desc">
              {searchQuery || typeFilter !== 'all'
                ? 'Try changing the type filter or clearing your search query.'
                : 'Upload your first image, video, or PDF document using the dropzone above.'}
            </p>
          </div>
        ) : (
          <div className="admin-media-grid">
            {visibleItems.map((item) => {
              const kind = inferMediaType(item);
              const rawPath = getMediaPath(item);
              const src = resolveMediaSrc(rawPath);
              const isCopied = copiedId === item.id;

              return (
                <article key={item.id} className="admin-media-card">
                  <div className="admin-media-thumb">
                    {kind === 'image' ? (
                      <img src={src} alt={item.alt_text || item.title} loading="lazy" />
                    ) : kind === 'video' ? (
                      <video src={src} preload="metadata" muted />
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', color: '#475569' }}>
                        <FileText size={32} />
                        <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>PDF Document</span>
                      </div>
                    )}
                    <span className="admin-media-type-pill">
                      {kind === 'image' ? 'Image' : kind === 'video' ? 'Video' : kind === 'document' ? 'PDF' : 'File'}
                    </span>
                  </div>

                  <div className="admin-media-meta">
                    <h3 className="admin-media-title" title={item.title}>{item.title}</h3>
                    <p className="admin-media-sub" title={item.alt_text || item.file_name || rawPath}>
                      {item.alt_text || item.file_name || rawPath}
                    </p>
                    <p className="admin-media-sub">
                      {formatBytes(item.file_size)} · {new Date(item.uploaded_at).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="admin-media-actions">
                    <button
                      type="button"
                      className="admin-btn admin-btn--secondary admin-btn--sm"
                      style={{ flex: 1 }}
                      onClick={() => void handleCopyUrl(item)}
                      title={`Copy ${rawPath}`}
                    >
                      {isCopied ? <Check size={13} color="#16a34a" /> : <Copy size={13} />}
                      {isCopied ? 'Copied' : 'Copy URL'}
                    </button>
                    <button
                      type="button"
                      className="admin-btn admin-btn--secondary admin-btn--sm"
                      onClick={() => openEditModal(item)}
                      aria-label={`Edit metadata for ${item.title}`}
                      title="Edit metadata"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      type="button"
                      className="admin-btn admin-btn--danger admin-btn--sm"
                      onClick={() => setDeletingItem(item)}
                      aria-label={`Delete ${item.title}`}
                      title="Delete asset"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Edit Metadata Modal */}
      {editingItem && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Edit Media Metadata"
          onClick={() => setEditingItem(null)}
        >
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">Edit Media Metadata</h2>
              <button
                type="button"
                className="admin-btn admin-btn--ghost admin-btn--sm"
                onClick={() => setEditingItem(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSaveMetadata}>
              <div className="admin-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="admin-media-picker-box">
                  <div className="admin-media-picker-thumb">
                    {inferMediaType(editingItem) === 'image' ? (
                      <img src={resolveMediaSrc(getMediaPath(editingItem))} alt={editingItem.alt_text || editingItem.title} />
                    ) : inferMediaType(editingItem) === 'video' ? (
                      <Film size={22} />
                    ) : (
                      <FileText size={22} />
                    )}
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', color: '#0f172a', wordBreak: 'break-all' }}>
                      {editingItem.file_name || getMediaPath(editingItem)}
                    </div>
                    <div className="admin-hint">
                      {formatBytes(editingItem.file_size)} · Path: {getMediaPath(editingItem)}
                    </div>
                  </div>
                </div>

                <div className="admin-field">
                  <label htmlFor="media-edit-title" className="admin-label">Title *</label>
                  <input
                    id="media-edit-title"
                    type="text"
                    className="admin-input"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="media-edit-alt" className="admin-label">Alt Text</label>
                  <input
                    id="media-edit-alt"
                    type="text"
                    className="admin-input"
                    value={editAltText}
                    onChange={(e) => setEditAltText(e.target.value)}
                    placeholder="Describe the image for screen readers and SEO"
                  />
                </div>

                <div className="admin-field">
                  <label htmlFor="media-edit-caption" className="admin-label">Caption</label>
                  <textarea
                    id="media-edit-caption"
                    className="admin-textarea"
                    rows={3}
                    value={editCaption}
                    onChange={(e) => setEditCaption(e.target.value)}
                    placeholder="Optional caption or usage notes..."
                  />
                </div>
              </div>
              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary"
                  onClick={() => setEditingItem(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn--primary" disabled={savingEdit}>
                  {savingEdit ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingItem && (
        <div
          className="admin-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Media Deletion"
          onClick={() => setDeletingItem(null)}
        >
          <div className="admin-modal" style={{ maxWidth: '460px' }} onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2 className="admin-modal-title">Delete Media Asset</h2>
              <button
                type="button"
                className="admin-btn admin-btn--ghost admin-btn--sm"
                onClick={() => setDeletingItem(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <div className="admin-modal-body">
              <p style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontWeight: 500 }}>
                Are you sure you want to permanently delete <strong>{deletingItem.title}</strong>?
              </p>
              <p className="admin-hint">
                Any testimonials or SEO entries referencing this asset will have their image reference cleared.
              </p>
            </div>
            <div className="admin-modal-footer">
              <button
                type="button"
                className="admin-btn admin-btn--secondary"
                onClick={() => setDeletingItem(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="admin-btn admin-btn--danger-solid"
                onClick={() => void handleConfirmDelete()}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Asset'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
