import React, { useEffect, useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Target,
  FileText,
  PenSquare,
  Briefcase,
  Image,
  Search,
  Settings,
  Bell,
} from 'lucide-react';
import { clearAdminToken } from './adminApi';
import './AdminLayout.css';

export const AdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!sidebarOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [sidebarOpen]);

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    clearAdminToken();
    navigate('/admin/login');
  };

  const menuItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={18} aria-hidden="true" /> },
    { label: 'Demo Requests', path: '/admin/demo-requests', icon: <Target size={18} aria-hidden="true" /> },
    { label: 'Content', path: '/admin/content', icon: <FileText size={18} aria-hidden="true" /> },
    { label: 'Blogs', path: '/admin/blogs', icon: <PenSquare size={18} aria-hidden="true" /> },
    { label: 'Careers', path: '/admin/careers', icon: <Briefcase size={18} aria-hidden="true" /> },
    { label: 'Media', path: '/admin/media', icon: <Image size={18} aria-hidden="true" /> },
    { label: 'SEO', path: '/admin/seo', icon: <Search size={18} aria-hidden="true" /> },
    { label: 'Settings', path: '/admin/settings', icon: <Settings size={18} aria-hidden="true" /> },
  ];

  return (
    <div className="admin-layout">
      {/* Mobile Overlay */}
      {sidebarOpen && <div className="admin-sidebar-overlay" onClick={() => setSidebarOpen(false)} />}
      
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <Link to="/admin/dashboard" className="admin-logo">
            Sentr AI <span>Admin</span>
          </Link>
          <button className="admin-close-btn" aria-label="Close sidebar" onClick={() => setSidebarOpen(false)}>×</button>
        </div>
        
        <nav className="admin-nav">
          <ul>
            {menuItems.map(item => (
              <li key={item.path}>
                <Link 
                  to={item.path} 
                  className={`admin-nav-link ${location.pathname.startsWith(item.path) ? 'active' : ''}`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <span className="admin-nav-icon">{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <div className="admin-avatar">SA</div>
            <div className="admin-user-details">
              <strong>Super Admin</strong>
              <span>admin@sentrai.in</span>
            </div>
          </div>
          <button onClick={handleLogout} className="admin-logout-btn">
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Top Header */}
        <header className="admin-header">
          <button className="admin-menu-toggle" aria-label="Open menu" onClick={() => setSidebarOpen(true)}>
            ☰
          </button>
          <div className="admin-header-right">
            <button className="admin-header-btn" aria-label="Notifications"><Bell size={18} aria-hidden="true" /></button>
            <Link to="/" target="_blank" rel="noopener noreferrer" className="admin-header-link">View Site ↗</Link>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="admin-content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
