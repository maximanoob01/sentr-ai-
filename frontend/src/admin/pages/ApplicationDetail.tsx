import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { adminFetch } from '../adminApi';

interface ApplicationNoteItem {
  id: number;
  note: string;
  created_by_name?: string;
  created_at: string;
}

interface ApplicationData {
  id: number;
  application_id: string;
  full_name: string;
  email: string;
  phone: string;
  current_job_title: string;
  years_of_experience: string;
  preferred_location: string;
  linkedin_url: string;
  portfolio_url: string;
  github_url: string;
  cover_letter: string;
  resume: string | null;
  status: string;
  applied_at: string;
  job_details?: { title?: string };
  notes?: ApplicationNoteItem[];
}

export const ApplicationDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState<ApplicationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('NEW');
  const [internalNote, setInternalNote] = useState('');

  const loadApplication = async () => {
    if (!id) return;
    setLoading(true);
    setError('');
    try {
      const res = await adminFetch(`/api/admin/applications/${id}/`);
      if (!res.ok) throw new Error('Unable to load application.');
      const data: ApplicationData = await res.json();
      setApplication(data);
      setStatus(data.status || 'NEW');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load application.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplication();
  }, [id]);

  const handleStatusChange = async (newStatus: string) => {
    if (!id) return;
    const prev = status;
    setStatus(newStatus);
    try {
      const res = await adminFetch(`/api/admin/applications/${id}/change_status/`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) setStatus(prev);
    } catch {
      setStatus(prev);
    }
  };

  const handleAddNote = async () => {
    if (!id || !internalNote.trim()) return;
    const res = await adminFetch(`/api/admin/applications/${id}/add_note/`, {
      method: 'POST',
      body: JSON.stringify({ note: internalNote.trim() }),
    });
    if (res.ok) {
      setInternalNote('');
      loadApplication();
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', color: '#64748b' }}>Loading application...</div>;
  }

  if (error || !application) {
    return (
      <div style={{ padding: '2rem', color: '#dc2626' }}>
        {error || 'Application not found.'}{' '}
        <button onClick={() => navigate('/admin/careers/applications')} style={{ marginLeft: '0.5rem', color: '#2563eb', background: 'none', border: 'none', cursor: 'pointer' }}>
          Back to applications
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '4rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={() => navigate('/admin/careers/applications')} aria-label="Back to applications" style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: '#64748b' }}>←</button>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.25rem 0' }}>{application.full_name}</h1>
            <p style={{ color: '#64748b', margin: 0, fontSize: '0.9rem' }}>
              Application for {application.job_details?.title || 'Position'} • Submitted {new Date(application.applied_at).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569' }}>Status:</span>
          <select
            aria-label="Application status"
            value={status}
            onChange={(e) => handleStatusChange(e.target.value)}
            style={{ padding: '0.5rem 1rem', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.9rem', background: 'white', fontWeight: 600, color: '#0f172a', cursor: 'pointer' }}
          >
            <option value="NEW">New</option>
            <option value="REVIEW">Under Review</option>
            <option value="SHORTLISTED">Shortlisted</option>
            <option value="INTERVIEW">Interview</option>
            <option value="SELECTED">Selected</option>
            <option value="REJECTED">Rejected</option>
            <option value="WITHDRAWN">Withdrawn</option>
          </select>
        </div>
      </header>

      <div style={{ display: 'flex', gap: '2rem' }}>
        <div style={{ flex: 2, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f172a', margin: '0 0 1.5rem 0', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>Candidate Information</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div>
                <span style={{ display: 'block', fontSize: '0.8rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Email</span>
                <span style={{ color: '#0f172a', fontWeight: 500 }}>{application.email}</span>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.8rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Phone</span>
                <span style={{ color: '#0f172a', fontWeight: 500 }}>{application.phone}</span>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.8rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Current Role</span>
                <span style={{ color: '#0f172a', fontWeight: 500 }}>{application.current_job_title || 'Not provided'}</span>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.8rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Experience</span>
                <span style={{ color: '#0f172a', fontWeight: 500 }}>{application.years_of_experience || 'Not provided'}</span>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.8rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Location</span>
                <span style={{ color: '#0f172a', fontWeight: 500 }}>{application.preferred_location || 'Not provided'}</span>
              </div>
              <div>
                <span style={{ display: 'block', fontSize: '0.8rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.25rem' }}>Links</span>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  {application.linkedin_url && <a href={application.linkedin_url} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: 500 }}>LinkedIn</a>}
                  {application.portfolio_url && <a href={application.portfolio_url} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: 500 }}>Portfolio</a>}
                  {application.github_url && <a href={application.github_url} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: 500 }}>GitHub</a>}
                </div>
              </div>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f172a', margin: '0 0 1.5rem 0', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.75rem' }}>Cover Letter / Message</h2>
            <div style={{ color: '#334155', lineHeight: 1.6, fontSize: '0.95rem' }}>
              {application.cover_letter || 'No cover letter provided.'}
            </div>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#0f172a', margin: '0 0 1rem 0' }}>Resume</h3>
            {application.resume ? (
              <a
                href={application.resume}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'block', textAlign: 'center', width: '100%', padding: '0.6rem', border: 'none', background: '#2563eb', color: 'white', borderRadius: '6px', fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none', boxSizing: 'border-box' }}
              >
                Download Resume
              </a>
            ) : (
              <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>No resume file attached.</p>
            )}
          </div>

          <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#0f172a', margin: '0 0 1rem 0' }}>Internal Notes</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
              {(application.notes || []).map(note => (
                <div key={note.id} style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#0f172a' }}>{note.created_by_name || 'Admin'}</span>
                    <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{new Date(note.created_at).toLocaleDateString()}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: '#334155', lineHeight: 1.5 }}>{note.note}</p>
                </div>
              ))}
            </div>

            <textarea
              aria-label="Internal candidate note"
              value={internalNote}
              onChange={(e) => setInternalNote(e.target.value)}
              placeholder="Add a private note (not visible to candidate)..."
              rows={3}
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.85rem', resize: 'vertical', marginBottom: '0.75rem', boxSizing: 'border-box' }}
            />
            <button
              onClick={handleAddNote}
              style={{ width: '100%', padding: '0.5rem', border: '1px solid #cbd5e1', background: 'white', color: '#0f172a', borderRadius: '6px', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}
            >
              Add Note
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
