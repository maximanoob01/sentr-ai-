import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { adminFetch } from '../adminApi';

const EXPERIENCE_OPTIONS = [
  'Fresher / 0–1 Years',
  '1–3 Years',
  '3–5 Years',
  '5–8 Years',
  '8+ Years',
];

const slugifyText = (text: string): string =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

const buildSeoSuggestions = (data: {
  title: string;
  department: string;
  location: string;
  work_mode: string;
  experience_required: string;
  description: string;
}) => {
  const cleanTitle = data.title.trim();
  const cleanLoc = data.location.trim();
  const cleanDesc = data.description.replace(/\s+/g, ' ').trim();

  // Suggest slug from title (or first few words of description if title is empty)
  const slugSource = cleanTitle
    ? `${cleanTitle}${cleanLoc ? ` ${cleanLoc.split(',')[0]}` : ''}`
    : cleanDesc.split(' ').slice(0, 6).join(' ');
  const suggestedSlug = slugifyText(slugSource);

  // Suggest SEO title from title + description/location context
  const descLead = cleanDesc
    ? cleanDesc.split(/[.!?]/)[0].trim().slice(0, 55)
    : '';
  const suggestedSeoTitle = cleanTitle
    ? `${cleanTitle}${cleanLoc ? ` — ${cleanLoc}` : ''} | Careers at Sentr AI`
    : descLead
      ? `${descLead} | Careers at Sentr AI`
      : '';

  // Suggest Meta Description primarily from Job Description, enriched with role details
  let suggestedSeoDesc = '';
  if (cleanDesc) {
    const prefix = cleanTitle
      ? `Apply for ${cleanTitle}${cleanLoc ? ` (${cleanLoc}, ${data.work_mode})` : ''}. `
      : '';
    const remaining = Math.max(60, 158 - prefix.length);
    const snippet =
      cleanDesc.length > remaining
        ? `${cleanDesc.slice(0, remaining - 3).trim()}...`
        : cleanDesc;
    suggestedSeoDesc = `${prefix}${snippet}`.trim();
  } else if (cleanTitle) {
    suggestedSeoDesc = `Join Sentr AI as ${cleanTitle}${data.department ? ` in ${data.department}` : ''}${cleanLoc ? ` (${cleanLoc})` : ''}${data.experience_required ? ` · ${data.experience_required}` : ''}.`;
  }

  return { suggestedSlug, suggestedSeoTitle, suggestedSeoDesc };
};

export const JobEditor: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<'DETAILS' | 'DESCRIPTION' | 'SEO'>('DETAILS');
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(!!id);
  const [errorMsg, setErrorMsg] = useState('');

  const [manualSeo, setManualSeo] = useState({
    slug: false,
    seo_title: false,
    seo_description: false,
  });

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    department: '',
    location: '',
    work_mode: 'On-site',
    employment_type: 'Full-time',
    experience_required: '1–3 Years',
    salary_range: '',
    description: '',
    responsibilities: '',
    requirements: '',
    preferred_skills: '',
    benefits: '',
    seo_title: '',
    seo_description: '',
  });

  useEffect(() => {
    if (!id) return;
    adminFetch(`/api/admin/jobs/${id}/`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch job details');
        return res.json();
      })
      .then((data) => {
        setFormData({
          title: data.title || '',
          slug: data.slug || '',
          department: data.department || '',
          location: data.location || '',
          work_mode: data.work_mode || 'On-site',
          employment_type: data.employment_type || 'Full-time',
          experience_required: data.experience_required || '1–3 Years',
          salary_range: data.salary_range || '',
          description: data.description || '',
          responsibilities: data.responsibilities || '',
          requirements: data.requirements || '',
          preferred_skills: data.preferred_skills || '',
          benefits: data.benefits || '',
          seo_title: data.seo_title || '',
          seo_description: data.seo_description || '',
        });
        setManualSeo({
          slug: Boolean(data.slug),
          seo_title: Boolean(data.seo_title),
          seo_description: Boolean(data.seo_description),
        });
        setInitialLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load job', err);
        setErrorMsg('Unable to load job details.');
        setInitialLoading(false);
      });
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === 'slug' || name === 'seo_title' || name === 'seo_description') {
      setManualSeo((prev) => ({ ...prev, [name]: value.trim() !== '' }));
      setFormData((prev) => ({ ...prev, [name]: value }));
      return;
    }

    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      const { suggestedSlug, suggestedSeoTitle, suggestedSeoDesc } = buildSeoSuggestions(next);
      return {
        ...next,
        slug: manualSeo.slug ? prev.slug : suggestedSlug,
        seo_title: manualSeo.seo_title ? prev.seo_title : suggestedSeoTitle,
        seo_description: manualSeo.seo_description ? prev.seo_description : suggestedSeoDesc,
      };
    });
  };

  const handleRegenerateSeo = () => {
    const { suggestedSlug, suggestedSeoTitle, suggestedSeoDesc } = buildSeoSuggestions(formData);
    setManualSeo({ slug: false, seo_title: false, seo_description: false });
    setFormData((prev) => ({
      ...prev,
      slug: suggestedSlug,
      seo_title: suggestedSeoTitle,
      seo_description: suggestedSeoDesc,
    }));
  };

  const handleSave = async (status: 'DRAFT' | 'PUBLISHED') => {
    setErrorMsg('');

    if (!formData.title.trim() || !formData.department.trim() || !formData.location.trim()) {
      setActiveTab('DETAILS');
      setErrorMsg('Please fill in Job Title, Department, and Location.');
      return;
    }
    if (!formData.description.trim() || !formData.responsibilities.trim() || !formData.requirements.trim()) {
      setActiveTab('DESCRIPTION');
      setErrorMsg('Please fill in Job Description, Responsibilities, and Requirements.');
      return;
    }

    const { suggestedSlug, suggestedSeoTitle, suggestedSeoDesc } = buildSeoSuggestions(formData);
    const finalSlug = (formData.slug || suggestedSlug || `job-${Date.now()}`).trim();

    setLoading(true);
    try {
      const url = id ? `/api/admin/jobs/${id}/` : '/api/admin/jobs/';
      const method = id ? 'PUT' : 'POST';
      const res = await adminFetch(url, {
        method,
        body: JSON.stringify({
          ...formData,
          slug: finalSlug,
          seo_title: formData.seo_title.trim() || suggestedSeoTitle,
          seo_description: formData.seo_description.trim() || suggestedSeoDesc,
          status,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        const detail =
          typeof errData === 'object' && errData !== null
            ? Object.entries(errData)
                .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : String(v)}`)
                .join(' | ')
            : 'Failed to save job.';
        throw new Error(detail || 'Failed to save job.');
      }

      navigate('/admin/careers');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to save job.');
    } finally {
      setLoading(false);
    }
  };

  const seoSuggestions = buildSeoSuggestions(formData);
  const experienceChoices = EXPERIENCE_OPTIONS.includes(formData.experience_required) || !formData.experience_required
    ? EXPERIENCE_OPTIONS
    : [formData.experience_required, ...EXPERIENCE_OPTIONS];

  if (initialLoading) {
    return <div style={{ maxWidth: '1200px', margin: '2rem auto', color: '#64748b' }}>Loading job details...</div>;
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '4rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={() => navigate('/admin/careers')} aria-label="Back to jobs" style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: '#64748b' }}>←</button>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>
            {id ? 'Edit Job Opening' : 'Create Job Opening'}
          </h1>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => handleSave('DRAFT')} disabled={loading} style={{ background: 'white', border: '1px solid #cbd5e1', color: '#0f172a', padding: '0.6rem 1.25rem', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>
            Save Draft
          </button>
          <button onClick={() => handleSave('PUBLISHED')} disabled={loading} style={{ background: '#2563eb', border: 'none', color: 'white', padding: '0.6rem 1.25rem', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }}>
            {loading ? 'Publishing...' : 'Publish Job'}
          </button>
        </div>
      </header>

      {errorMsg && (
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', padding: '0.85rem 1rem', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.9rem', fontWeight: 500 }}>
          {errorMsg}
        </div>
      )}

      <div style={{ display: 'flex', gap: '2rem' }}>
        {/* Main Editor Column */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
            {['DETAILS', 'DESCRIPTION', 'SEO'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as 'DETAILS' | 'DESCRIPTION' | 'SEO')}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '0.75rem 0',
                  fontWeight: 600,
                  cursor: 'pointer',
                  color: activeTab === tab ? '#2563eb' : '#64748b',
                  borderBottom: activeTab === tab ? '2px solid #2563eb' : '2px solid transparent',
                  marginBottom: '-1px',
                }}
              >
                {tab.charAt(0) + tab.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
            {activeTab === 'DETAILS' && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div style={{ gridColumn: '1 / -1' }}>
                  <label htmlFor="job-title" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Job Title *</label>
                  <input id="job-title" type="text" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Senior Software Engineer" style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '1rem' }} />
                </div>

                <div>
                  <label htmlFor="job-department" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Department *</label>
                  <input id="job-department" type="text" name="department" value={formData.department} onChange={handleChange} placeholder="e.g. Engineering" style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }} />
                </div>
                <div>
                  <label htmlFor="job-location" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Location *</label>
                  <input id="job-location" type="text" name="location" value={formData.location} onChange={handleChange} placeholder="e.g. Noida, India" style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }} />
                </div>

                <div>
                  <label htmlFor="job-work-mode" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Work Mode *</label>
                  <select id="job-work-mode" name="work_mode" value={formData.work_mode} onChange={handleChange} style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', background: 'white' }}>
                    <option value="On-site">On-site</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="job-employment-type" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Employment Type *</label>
                  <select id="job-employment-type" name="employment_type" value={formData.employment_type} onChange={handleChange} style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', background: 'white' }}>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="job-experience-required" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Experience Required</label>
                  <select id="job-experience-required" name="experience_required" value={formData.experience_required} onChange={handleChange} style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', background: 'white' }}>
                    {experienceChoices.map((exp) => (
                      <option key={exp} value={exp}>
                        {exp}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="job-salary-range" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Salary / Compensation (Optional)</label>
                  <input id="job-salary-range" type="text" name="salary_range" value={formData.salary_range} onChange={handleChange} placeholder="e.g. Competitive" style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }} />
                </div>
              </div>
            )}

            {activeTab === 'DESCRIPTION' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <label htmlFor="job-description" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Job Description *</label>
                  <textarea id="job-description" name="description" value={formData.description} onChange={handleChange} rows={5} placeholder="Describe the role, impact, and key technologies. SEO suggestions will auto-update from this." style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', resize: 'vertical' }} />
                </div>
                <div>
                  <label htmlFor="job-responsibilities" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Responsibilities *</label>
                  <textarea id="job-responsibilities" name="responsibilities" value={formData.responsibilities} onChange={handleChange} rows={5} placeholder="Enter one responsibility per line..." style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', resize: 'vertical' }} />
                </div>
                <div>
                  <label htmlFor="job-requirements" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Requirements *</label>
                  <textarea id="job-requirements" name="requirements" value={formData.requirements} onChange={handleChange} rows={5} placeholder="Enter one requirement per line..." style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', resize: 'vertical' }} />
                </div>
                <div>
                  <label htmlFor="job-benefits" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Benefits (Optional)</label>
                  <textarea id="job-benefits" name="benefits" value={formData.benefits} onChange={handleChange} rows={4} style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', resize: 'vertical' }} />
                </div>
              </div>
            )}

            {activeTab === 'SEO' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.75rem 1rem' }}>
                  <span style={{ fontSize: '0.84rem', color: '#475569' }}>
                    SEO fields are auto-suggested from your Job Title &amp; Description and can be edited freely.
                  </span>
                  <button
                    type="button"
                    onClick={handleRegenerateSeo}
                    style={{ background: '#eff6ff', border: '1px solid #bfdbfe', color: '#1d4ed8', padding: '0.4rem 0.85rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Re-generate Suggestions
                  </button>
                </div>

                <div>
                  <label htmlFor="job-slug" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>URL Slug *</label>
                  <input id="job-slug" type="text" name="slug" value={formData.slug} onChange={handleChange} placeholder={seoSuggestions.suggestedSlug || 'e.g. senior-software-engineer-noida'} style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }} />
                </div>
                <div>
                  <label htmlFor="job-seo-title" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>SEO Title</label>
                  <input id="job-seo-title" type="text" name="seo_title" value={formData.seo_title} onChange={handleChange} placeholder={seoSuggestions.suggestedSeoTitle || 'Auto-suggested from job title & description'} style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem' }} />
                </div>
                <div>
                  <label htmlFor="job-seo-description" style={{ display: 'block', fontWeight: 600, color: '#334155', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Meta Description</label>
                  <textarea id="job-seo-description" name="seo_description" value={formData.seo_description} onChange={handleChange} rows={3} placeholder={seoSuggestions.suggestedSeoDesc || 'Auto-suggested summary from job description'} style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.9rem', resize: 'vertical' }} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
