import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from './AdminLayout';
import { adminFetch, clearAdminToken, getAdminToken } from './adminApi';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { BlogList } from './pages/BlogList';
import { BlogEditor } from './pages/BlogEditor';
import { JobList } from './pages/JobList';
import { JobEditor } from './pages/JobEditor';
import { ApplicationList } from './pages/ApplicationList';
import { ApplicationDetail } from './pages/ApplicationDetail';
import { DemoRequestList } from './pages/DemoRequestList';
import { ContentManager } from './pages/ContentManager';
import { MediaLibrary } from './pages/MediaLibrary';
import { SeoManager } from './pages/SeoManager';
import { SettingsManager } from './pages/SettingsManager';

const RequireAdminAuth: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const [status, setStatus] = useState<'checking' | 'ok' | 'unauthorized'>(() =>
    getAdminToken() ? 'checking' : 'unauthorized'
  );

  useEffect(() => {
    if (!getAdminToken()) {
      setStatus('unauthorized');
      return;
    }
    let active = true;
    adminFetch('/api/admin/me/')
      .then((res) => {
        if (!active) return;
        if (res.ok) {
          setStatus('ok');
        } else {
          clearAdminToken();
          setStatus('unauthorized');
        }
      })
      .catch(() => {
        if (active) setStatus('unauthorized');
      });
    return () => {
      active = false;
    };
  }, []);

  if (status === 'checking') {
    return <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>Verifying admin session...</div>;
  }
  if (status === 'unauthorized') {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

export const AdminApp: React.FC = () => {
  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      <Route path="/" element={<RequireAdminAuth><AdminLayout /></RequireAdminAuth>}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="demo-requests" element={<DemoRequestList />} />
        
        {/* Content CMS */}
        <Route path="content" element={<ContentManager />} />
        
        {/* Blog CMS */}
        <Route path="blogs" element={<BlogList />} />
        <Route path="blogs/new" element={<BlogEditor />} />
        <Route path="blogs/edit/:id" element={<BlogEditor />} />

        {/* Careers CMS */}
        <Route path="careers" element={<JobList />} />
        <Route path="careers/jobs/new" element={<JobEditor />} />
        <Route path="careers/jobs/edit/:id" element={<JobEditor />} />
        <Route path="careers/applications" element={<ApplicationList />} />
        <Route path="careers/applications/:id" element={<ApplicationDetail />} />

        <Route path="media/*" element={<MediaLibrary />} />
        <Route path="seo/*" element={<SeoManager />} />
        <Route path="settings/*" element={<SettingsManager />} />
      </Route>
    </Routes>
  );
};
