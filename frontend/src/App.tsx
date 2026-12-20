import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link, Navigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ReactLenis, useLenis } from 'lenis/react';
import type { LenisRef } from 'lenis/react';
import 'lenis/dist/lenis.css';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { RouteSeo } from './components/RouteSeo';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import { CookieConsent } from './components/CookieConsent';
import { apiUrl } from './utils/api';
import {
  TurnstileWidget,
  getTurnstileSiteKey,
  type TurnstileWidgetHandle,
} from './components/TurnstileWidget';
import heroImg from './assets/contact us/hero.webp';
import magzineImg from './assets/magzine.webp';
import siliconImg from './assets/alliance logo/silicon.webp';
import featureBg from './assets/solution/backk.webp';
import './styles/globals.css';
import './styles/components.css';
import './pages/ContactPage.css';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const AindriPage = lazy(() => import('./pages/AindriPage').then((m) => ({ default: m.AindriPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })));
const CookiePage = lazy(() => import('./pages/CookiePage').then((m) => ({ default: m.CookiePage })));
const CareerPage = lazy(() => import('./pages/CareerPage').then((m) => ({ default: m.CareerPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPage })));
const CloudSolutionsPage = lazy(() => import('./pages/CloudSolutionsPage').then((m) => ({ default: m.CloudSolutionsPage })));
const AISolutionsPage = lazy(() => import('./pages/AISolutionsPage').then((m) => ({ default: m.AISolutionsPage })));
const IoTSolutionsPage = lazy(() => import('./pages/IoTSolutionsPage').then((m) => ({ default: m.IoTSolutionsPage })));
const EnterpriseITPage = lazy(() => import('./pages/EnterpriseITPage').then((m) => ({ default: m.EnterpriseITPage })));
const CybersecurityPage = lazy(() => import('./pages/CybersecurityPage').then((m) => ({ default: m.CybersecurityPage })));
const SolutionsPage = lazy(() => import('./pages/SolutionsPage').then((m) => ({ default: m.SolutionsPage })));
const SolutionDetailPage = lazy(() => import('./pages/SolutionDetailPage').then((m) => ({ default: m.SolutionDetailPage })));
const ProductsPage = lazy(() => import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage })));
const RoadmapPage = lazy(() => import('./pages/RoadmapPage').then((m) => ({ default: m.RoadmapPage })));
const ManufacturingPage = lazy(() => import('./pages/ManufacturingPage').then((m) => ({ default: m.ManufacturingPage })));
const HospitalityHealthcarePage = lazy(() => import('./pages/HospitalityHealthcarePage').then((m) => ({ default: m.HospitalityHealthcarePage })));
const IndustryDetailPage = lazy(() => import('./pages/IndustryDetailPage').then((m) => ({ default: m.IndustryDetailPage })));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage })));
const ResourceDetailPage = lazy(() => import('./pages/ResourceDetailPage').then((m) => ({ default: m.ResourceDetailPage })));
const PartnersPage = lazy(() => import('./pages/PartnersPage').then((m) => ({ default: m.PartnersPage })));
const AdminApp = lazy(() => import('./admin/AdminApp').then((m) => ({ default: m.AdminApp })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const FULL_CONTACT_SUBTITLE = "Whether you have a question about Aindri, need enterprise IT support or want to explore how we can work together — we're here.";

const CONTACT_SUBJECT_OPTIONS = [
  { label: 'Aindri — Intelligent Monitoring', inquiryType: 'indri' },
  { label: 'AI & Computer Vision Solutions', inquiryType: 'other' },
  { label: 'IoT & Industrial Automation', inquiryType: 'other' },
  { label: 'Manufacturing / Manufapp MES', inquiryType: 'other' },
  { label: 'Cybersecurity Solutions', inquiryType: 'cybersecurity' },
  { label: 'Cloud Infrastructure (Azure / AWS)', inquiryType: 'cloud' },
  { label: 'Enterprise IT & Digital Workplace', inquiryType: 'enterprise-it' },
  { label: 'Partnership & Alliances', inquiryType: 'partnership' },
  { label: 'General Inquiry', inquiryType: 'general' },
  { label: 'Other', inquiryType: 'other' },
];

const HEARD_ABOUT_OPTIONS = [
  'Google Search',
  'LinkedIn',
  'Social Media',
  'Referral / Word of Mouth',
  'SiliconIndia Magazine',
  'Event / Conference',
  'Other',
];

const ContactPage: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollLeft = () => { if (scrollRef.current) scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' }); };
  const scrollRight = () => { if (scrollRef.current) scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' }); };

  const [displayedSubtitle, setDisplayedSubtitle] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    subject: '',
    heardAbout: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileRef = useRef<TurnstileWidgetHandle>(null);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setSubmitStatus('error');
      setSubmitMessage('Please fill in your name, email, subject, and message.');
      return;
    }

    if (getTurnstileSiteKey() && !turnstileToken) {
      setSubmitStatus('error');
      setSubmitMessage('Please complete the security verification before sending.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setSubmitMessage('');

    try {
      const selectedSubject = CONTACT_SUBJECT_OPTIONS.find((opt) => opt.label === formData.subject);
      const metaLines: string[] = [`Subject: ${formData.subject.trim()}`];
      if (formData.heardAbout.trim()) {
        metaLines.push(`How did you hear about us: ${formData.heardAbout.trim()}`);
      }

      const payload = {
        full_name: formData.name.trim(),
        company: formData.company.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        inquiry_type: selectedSubject?.inquiryType || 'general',
        subject: formData.subject.trim(),
        heard_about: formData.heardAbout.trim(),
        message: `${metaLines.join('\n')}\n\n${formData.message.trim()}`,
        ...(turnstileToken ? { 'cf-turnstile-response': turnstileToken } : {}),
      };

      const res = await fetch(apiUrl('/api/contact/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Unable to send your message. Please try again.');
      }

      setSubmitStatus('success');
      setSubmitMessage(
        data.message || 'Thank you for your response. We will review your request and get back to you within 24 hours.'
      );
      setFormData({ name: '', company: '', phone: '', email: '', subject: '', heardAbout: '', message: '' });
    } catch (err) {
      setSubmitStatus('error');
      setSubmitMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
      turnstileRef.current?.reset();
      setTurnstileToken('');
    }
  };

  useEffect(() => {
    let currentIndex = 0;
    let timeoutId: number;

    const typeNextChar = () => {
      if (currentIndex < FULL_CONTACT_SUBTITLE.length) {
        currentIndex++;
        setDisplayedSubtitle(FULL_CONTACT_SUBTITLE.slice(0, currentIndex));
        const char = FULL_CONTACT_SUBTITLE[currentIndex - 1];
        const delay = char === '.' ? 180 : char === ',' || char === '—' || char === '-' ? 90 : 16;
        timeoutId = window.setTimeout(typeNextChar, delay);
      } else {
        setIsTypingDone(true);
      }
    };

    timeoutId = window.setTimeout(typeNextChar, 350);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <main className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div
          className="contact-hero__bg"
          style={{ backgroundImage: `url(${heroImg})` }}
        />
        <div className="container contact-hero__content">
          <h1 className="contact-hero__title">
            Contact Sentr AI
          </h1>
          <p className="contact-hero__desc">
            {displayedSubtitle}
            <span
              className={`contact-typing-cursor ${isTypingDone ? 'contact-typing-cursor--done' : ''}`}
              aria-hidden="true"
            />
          </p>
        </div>
      </section>

      {/* Main Contact Card */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-card fade-in-up">
            {/* Left Panel */}
            <div className="contact-card__left">
              <h3 className="contact-card__heading">Get in touch</h3>
              <p className="contact-card__lead">
                Fill out the form or reach out to us using the contact details provided. We would love to hear from you.
              </p>

              <div className="contact-card__info-list">
                {/* Location */}
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div>
                    <h4>Our Location</h4>
                    <p>F2, Sector-8, Noida,<br/>Uttar Pradesh, India</p>
                  </div>
                </div>

                {/* Email */}
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  </div>
                  <div>
                    <h4>Email Address</h4>
                    <a href="mailto:info@sentrai.in">info@sentrai.in</a>
                  </div>
                </div>

                {/* Phone */}
                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <div>
                    <h4>Phone Number</h4>
                    <a href="tel:+918851847821">+91 8851847821</a>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="contact-card__socials">
                <h4>Follow us on LinkedIn</h4>
                <div className="contact-card__social-links">
                  <a href="https://www.linkedin.com/company/sentr-ai/home/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a>
                </div>
              </div>
            </div>

            {/* Right Panel */}
            <div className="contact-card__right">
              <h3 className="contact-card__heading">Send us a message</h3>
              
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="contact-form__row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Name</label>
                    <input
                      type="text"
                      id="name"
                      className="form-input"
                      placeholder="Name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="company">Company</label>
                    <input
                      type="text"
                      id="company"
                      className="form-input"
                      placeholder="Company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      className="form-input"
                      placeholder="Phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      className="form-input"
                      placeholder="Email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>
                
                <div className="contact-form__row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="subject">Subject</label>
                    <select
                      id="subject"
                      className="form-select"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    >
                      <option value="">Select a subject</option>
                      {CONTACT_SUBJECT_OPTIONS.map((opt) => (
                        <option key={opt.label} value={opt.label}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="heardAbout">How did you hear about us?</label>
                    <select
                      id="heardAbout"
                      className="form-select"
                      value={formData.heardAbout}
                      onChange={(e) => setFormData({ ...formData, heardAbout: e.target.value })}
                    >
                      <option value="">Select an option</option>
                      {HEARD_ABOUT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="form-group form-group--last">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    className="form-textarea"
                    placeholder="Message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>

                <TurnstileWidget
                  ref={turnstileRef}
                  action="contact"
                  onTokenChange={setTurnstileToken}
                />

                {submitStatus !== 'idle' && (
                  <div
                    role="status"
                    style={{
                      marginBottom: '1rem',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      fontSize: '0.88rem',
                      lineHeight: 1.45,
                      background: submitStatus === 'success' ? '#eff6ff' : '#fef2f2',
                      border: `1px solid ${submitStatus === 'success' ? '#bfdbfe' : '#fecaca'}`,
                      color: submitStatus === 'success' ? '#1e40af' : '#991b1b',
                    }}
                  >
                    {submitMessage}
                  </div>
                )}
                
                <button type="submit" className="contact-form__btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* SiliconIndia Feature Section */}
      <section className="contact-feature-section">
        <div
          className="contact-feature__bg"
          style={{ backgroundImage: `url(${featureBg})` }}
          aria-hidden="true"
        />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="contact-feature__grid">
            <div className="fade-in-up contact-feature__text">
              <h2 className="contact-feature__title">
                Featured in <img src={siliconImg} alt="SiliconIndia" style={{ height: '1.2em', objectFit: 'contain', verticalAlign: 'middle' }} /> Magazine
              </h2>
              <h3 className="contact-feature__subtitle">
                Recognized for Intelligent Monitoring & Enterprise Technology
              </h3>
              <p className="contact-feature__desc">
                Sentr AI has been shortlisted for SiliconIndia Magazine's “Top Company in Intelligent Monitoring System Solution of the Year 2026” special edition.
              </p>
              <p className="contact-feature__desc">
                The feature highlights Sentr AI's work across intelligent monitoring, cybersecurity, enterprise IT, cloud and managed services.
              </p>
              <Link to="/company/about" className="contact-feature__btn">
                Learn About Sentr AI 
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </Link>
            </div>

            <div className="fade-in-up contact-feature__visual">
              <div className="contact-feature__img-wrap">
                <img src={magzineImg} alt="SiliconIndia Magazine Feature" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Insights / Blog Section */}
      <section className="contact-insights-section">
        <div className="container">
          <div className="contact-insights__header">
            <div>
              <span className="section-label">Latest Insights</span>
              <h2 className="contact-insights__title">
                News & Resources
              </h2>
            </div>
            <div className="contact-insights__nav">
              <button onClick={scrollLeft} className="contact-insights__nav-btn" aria-label="Previous insight">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>
              </button>
              <button onClick={scrollRight} className="contact-insights__nav-btn" aria-label="Next insight">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>
              </button>
            </div>
          </div>
          <div ref={scrollRef} className="contact-insights__carousel">
            {/* Card 1 */}
            <div className="fade-in-up contact-insight-card" style={{ transitionDelay: '0.1s' }}>
              <span className="contact-insight-card__tag">Technology</span>
              <h4 className="contact-insight-card__title">Why Business Email Is Essential for Every Organization</h4>
              <p className="contact-insight-card__desc">
                Discover why reliable business email remains a critical communication channel for modern organizations, supporting professional communication, collaboration, and day-to-day business operations.
              </p>
              <div className="contact-insight-card__footer">
                <Link to="/blog">
                  Read Article <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="fade-in-up contact-insight-card" style={{ transitionDelay: '0.2s' }}>
              <span className="contact-insight-card__tag">Artificial Intelligence</span>
              <h4 className="contact-insight-card__title">How AI Is Impacting the Technology Industry</h4>
              <p className="contact-insight-card__desc">
                Artificial Intelligence is reshaping the technology landscape—from everyday digital experiences to cloud computing and enterprise systems. Explore how AI is changing the way businesses use and deliver technology.
              </p>
              <div className="contact-insight-card__footer">
                <Link to="/blog">
                  Read Article <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="fade-in-up contact-insight-card" style={{ transitionDelay: '0.3s' }}>
              <span className="contact-insight-card__tag">Cloud Infrastructure</span>
              <h4 className="contact-insight-card__title">Understanding Cloud Management: Why It Matters for Businesses</h4>
              <p className="contact-insight-card__desc">
                As businesses increasingly depend on cloud infrastructure, effective cloud management has become essential. Learn why organizations need better visibility, control, and management across their cloud environments.
              </p>
              <div className="contact-insight-card__footer">
                <Link to="/blog">
                  Read Article <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </Link>
              </div>
            </div>

            {/* Card 4 */}
            <div className="fade-in-up contact-insight-card" style={{ transitionDelay: '0.4s' }}>
              <span className="contact-insight-card__tag">Cybersecurity</span>
              <h4 className="contact-insight-card__title">How AI Is Transforming Cybersecurity in India</h4>
              <p className="contact-insight-card__desc">
                Explore how Artificial Intelligence is being applied to cybersecurity through real-time threat detection, predictive analysis, automated responses, and more proactive security strategies.
              </p>
              <div className="contact-insight-card__footer">
                <Link to="/blog">
                  Read Article <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

const IndriRedirect: React.FC = () => {
  const location = useLocation();
  return <Navigate to={`/products/aindri${location.hash || ''}`} replace />;
};

const CloudInfrastructureRedirect: React.FC = () => {
  const location = useLocation();
  return <Navigate to={`/cloud-solutions${location.hash || ''}`} replace />;
};

// Sync Lenis scroll events with GSAP ScrollTrigger
const LenisScrollSync: React.FC = () => {
  useLenis(() => {
    ScrollTrigger.update();
  });
  return null;
};

// Router-agnostic inner app exported for both BrowserRouter and SSR StaticRouter
export const AppContent: React.FC = () => {
  const location = useLocation();
  const lenisRef = useRef<LenisRef>(null);
  const [isClient, setIsClient] = useState(false);
  const isAdminRoute = location.pathname.startsWith('/admin');
  useScrollAnimation();

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Drive Lenis via GSAP ticker for unified 60/120fps animation sync
  useEffect(() => {
    if (!isClient || isAdminRoute) return;

    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, [isClient, isAdminRoute]);

  // Scroll to top on route change (unless hash anchor)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!location.hash) {
      lenisRef.current?.lenis?.scrollTo(0, { immediate: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
    return () => window.clearTimeout(refreshId);
  }, [location.pathname, location.hash]);

  return (
    <>
      <RouteSeo />
      {isClient && !isAdminRoute && (
        <ReactLenis
          root
          ref={lenisRef}
          options={{
            autoRaf: false,
            lerp: 0.085,
            duration: 1.2,
            smoothWheel: true,
          }}
        >
          <LenisScrollSync />
        </ReactLenis>
      )}
      {!isAdminRoute && location.pathname !== '/products/indri' && location.pathname !== '/products/aindri' && <Navbar />}
      <Suspense fallback={<div style={{ minHeight: '60vh', background: '#ffffff' }} />}>
        <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/indri" element={<IndriRedirect />} />
        <Route path="/products/aindri" element={<AindriPage />} />
        <Route path="/products/roadmap" element={<RoadmapPage />} />
        <Route path="/company/contact" element={<ContactPage />} />
        <Route path="/contact" element={<Navigate to="/company/contact" replace />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/solutions/intelligent-monitoring" element={<Navigate to="/products/aindri" replace />} />
        <Route path="/solutions/cloud-infrastructure" element={<CloudInfrastructureRedirect />} />
        <Route path="/solutions/cloud" element={<Navigate to="/cloud-solutions" replace />} />
        <Route path="/solutions/ai" element={<AISolutionsPage />} />
        <Route path="/solutions/iot" element={<IoTSolutionsPage />} />
        <Route path="/solutions/enterprise-it" element={<EnterpriseITPage />} />
        <Route path="/solutions/cybersecurity" element={<CybersecurityPage />} />
        <Route path="/solutions/:slug" element={<SolutionDetailPage />} />
        <Route path="/industries" element={<Navigate to="/industries/manufacturing" replace />} />
        <Route path="/industries/manufacturing" element={<ManufacturingPage />} />
        <Route path="/industries/hospitality-healthcare" element={<HospitalityHealthcarePage />} />
        <Route path="/industries/:slug" element={<IndustryDetailPage />} />
        <Route path="/cloud-solutions" element={<CloudSolutionsPage />} />
        <Route path="/microsoft-azure-solutions" element={<Navigate to="/cloud-solutions?openModal=true&provider=azure" replace />} />
        <Route path="/aws-cloud-solutions" element={<Navigate to="/cloud-solutions?openModal=true&provider=aws" replace />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/resources/:slug" element={<ResourceDetailPage />} />
        <Route path="/company" element={<Navigate to="/company/about" replace />} />
        <Route path="/company/about" element={<AboutPage />} />
        <Route path="/company/partners" element={<PartnersPage />} />
        <Route path="/company/careers" element={<CareerPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/cookie" element={<CookiePage />} />
        <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
      {!location.pathname.startsWith('/admin') && <Footer />}
      {!location.pathname.startsWith('/admin') && <CookieConsent />}
    </>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
