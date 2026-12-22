import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { setAdminToken } from '../adminApi';
import logoImg from '../../assets/logo.webp';
import bgImg from '../../assets/why us/bg.webp';
import './AdminLogin.css';

export const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const base = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
      const res = await fetch(`${base}/api/admin/login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.access) {
        setError(data.error || 'Invalid admin credentials.');
        return;
      }
      setAdminToken(data.access);
      navigate('/admin/dashboard');
    } catch {
      setError('Unable to reach the authentication server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login">
      <div
        className="admin-login__bg"
        style={{ backgroundImage: `url(${bgImg})` }}
        aria-hidden="true"
      />
      <div className="admin-login__overlay" aria-hidden="true" />

      <div className="admin-login__card">
        <div className="admin-login__header">
          <img src={logoImg} alt="Sentr AI" className="admin-login__logo" />
          <h1 className="admin-login__title">
            Sentr AI <span className="admin-login__badge">Admin</span>
          </h1>
          <p className="admin-login__subtitle">Sign in to manage your website</p>
        </div>

        <form onSubmit={handleLogin} className="admin-login__form">
          {error && <div className="admin-login__error">{error}</div>}

          <div className="admin-login__field">
            <label htmlFor="admin-login-email" className="admin-login__label">
              Email
            </label>
            <input
              id="admin-login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="admin-login__input"
              placeholder="admin@sentrai.in"
            />
          </div>

          <div className="admin-login__field">
            <label htmlFor="admin-login-password" className="admin-login__label">
              Password
            </label>
            <input
              id="admin-login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="admin-login__input"
              placeholder="••••••••"
            />
          </div>

          <div className="admin-login__hint">
            <span>Contact Super Admin to reset password</span>
          </div>

          <button type="submit" disabled={loading} className="admin-login__submit">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="admin-login__footer">
          <Link to="/" className="admin-login__back">
            ← Back to Website
          </Link>
        </div>
      </div>
    </div>
  );
};
