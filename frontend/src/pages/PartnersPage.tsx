import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiUrl } from '../utils/api';
import './PartnersPage.css';

import spaceImg from '../assets/solution/space.webp';
import warehouseImg from '../assets/aindri/warehouse.webp';
import secuImg from '../assets/solution/secu.webp';
import cctvImg from '../assets/cctv.webp';
import guestImg from '../assets/manfuapp/guest.webp';
import buildingImg from '../assets/solution/building.webp';
import handshakeImg from '../assets/career/handshake.webp';
import ereImg from '../assets/people/ere.png';
import ere1Img from '../assets/people/ere1.png';
import azureLogo from '../assets/cloud solutions/azure-clean.webp';
import m365Logo from '../assets/cloud solutions/365.webp';
import awsLogo from '../assets/cloud solutions/aws.webp';
import gcpLogo from '../assets/alliance logo/googlecloud-horiz.webp';
import oracleLogo from '../assets/alliance logo/oracle.webp';
import lenovoLogo from '../assets/lenvo.webp';
import manufappSlateImg from '../assets/manfuapp/slate.webp';

import alliance1 from '../assets/alliance logo/1.webp';
import alliance3 from '../assets/alliance logo/3.webp';
import alliance4 from '../assets/alliance logo/4.webp';
import alliance5 from '../assets/alliance logo/5.webp';
import alliance6 from '../assets/alliance logo/6.webp';
import alliance7 from '../assets/alliance logo/7.webp';
import alliance8 from '../assets/alliance logo/8.webp';
import alliance9 from '../assets/alliance logo/9.webp';
import alliance10 from '../assets/alliance logo/10.webp';
import alliance11 from '../assets/alliance logo/11.webp';
import alliance12 from '../assets/alliance logo/12.webp';
import alliance13 from '../assets/alliance logo/13.webp';

interface ConfirmedAlliance {
  id: string;
  name: string;
  category: string;
  logo: string;
  secondaryLogo?: string;
  description: string;
  linkLabel: string;
  linkTo: string;
}

const CONFIRMED_ALLIANCES: ConfirmedAlliance[] = [
  {
    id: 'microsoft',
    name: 'Microsoft Azure & Microsoft 365',
    category: 'Cloud & Digital Workplace',
    logo: azureLogo,
    secondaryLogo: m365Logo,
    description:
      'Cloud workload migration, virtual infrastructure, hybrid identity, and Microsoft 365 workplace modernization for enterprise teams.',
    linkLabel: 'Explore Cloud Solutions →',
    linkTo: '/cloud-solutions',
  },
  {
    id: 'aws',
    name: 'Amazon Web Services (AWS)',
    category: 'Cloud Infrastructure',
    logo: awsLogo,
    description:
      'Scalable compute, managed databases, backup & disaster recovery, and FinOps cost governance across Indian and global regions.',
    linkLabel: 'Explore AWS Capabilities →',
    linkTo: '/cloud-solutions',
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud',
    category: 'Cloud & Analytics',
    logo: gcpLogo,
    description:
      'Modern application hosting, Kubernetes orchestration, data pipelines, and Google Workspace collaboration deployments.',
    linkLabel: 'Explore Enterprise IT →',
    linkTo: '/solutions/enterprise-it',
  },
  {
    id: 'oracle',
    name: 'Oracle',
    category: 'Enterprise Database & Cloud',
    logo: oracleLogo,
    description:
      'Mission-critical enterprise database workloads, ERP readiness, and resilient infrastructure migration support.',
    linkLabel: 'Explore Data & Analytics →',
    linkTo: '/solutions/data-analytics',
  },
  {
    id: 'lenovo',
    name: 'Lenovo',
    category: 'Enterprise Hardware & Edge Compute',
    logo: lenovoLogo,
    description:
      'Commercial laptops, desktop workstations, ThinkSystem rackmount & tower servers, and edge compute nodes deployed and supported by Sentr AI.',
    linkLabel: 'Explore Hardware Solutions →',
    linkTo: '/solutions/hardware',
  },
  {
    id: 'manufapp',
    name: 'Manufapp MES',
    category: 'Smart Factory & Industrial Execution',
    logo: manufappSlateImg,
    description:
      'Shop-floor manufacturing execution integrating 9 core plant modules—inventory, planning, quality inspection, and preventive maintenance—with Aindri.',
    linkLabel: 'Explore Manufacturing & MES →',
    linkTo: '/industries/manufacturing',
  },
];

// PROVISIONAL_CONTENT: Alliance logo files 1.webp and 3.webp through 14.webp currently carry generic labels ("Alliance Partner 1"–"Alliance Partner 14") because original asset filenames lack company names; awaiting official partner company names and descriptions.
const PROVISIONAL_ALLIANCE_LOGOS = [
  { id: 'alliance-1', logo: alliance1, label: 'Alliance Partner 1' },
  { id: 'alliance-3', logo: alliance3, label: 'Alliance Partner 3' },
  { id: 'alliance-4', logo: alliance4, label: 'Alliance Partner 4' },
  { id: 'alliance-5', logo: alliance5, label: 'Alliance Partner 5' },
  { id: 'alliance-6', logo: alliance6, label: 'Alliance Partner 6' },
  { id: 'alliance-7', logo: alliance7, label: 'Alliance Partner 7' },
  { id: 'alliance-8', logo: alliance8, label: 'Alliance Partner 8' },
  { id: 'alliance-9', logo: alliance9, label: 'Alliance Partner 9' },
  { id: 'alliance-10', logo: alliance10, label: 'Alliance Partner 10' },
  { id: 'alliance-11', logo: alliance11, label: 'Alliance Partner 11' },
  { id: 'alliance-12', logo: alliance12, label: 'Alliance Partner 12' },
  { id: 'alliance-13', logo: alliance13, label: 'Alliance Partner 13' },
];

// PROVISIONAL_CONTENT: Partner engagement tracks summarize general collaboration models without formal tier SLAs or commercial rebate structures pending final Partner Program copy.
const PARTNER_TRACKS = [
  {
    title: 'Technology Alliances',
    summary:
      'Cloud hyperscalers, enterprise software vendors, and cybersecurity leaders integrating with Aindri, Manufapp MES, and managed workplace stacks.',
    bullets: [
      'Joint reference architectures for hybrid cloud and industrial AI',
      'Validated security, IAM/EDR, and backup interoperability',
      'Co-engineered customer proof-of-concepts and migrations',
    ],
  },
  {
    title: 'System Integrators & Channel Partners',
    summary:
      'Regional IT solution providers, industrial automation integrators, and managed service partners delivering Sentr AI platforms to enterprise sites.',
    bullets: [
      'Turnkey Aindri IMS and smart factory deployment support',
      'Pre-sales architecture sizing and technical enablement',
      'Coordinated escalation and managed service handoffs',
    ],
  },
  {
    title: 'Industrial Hardware & OEM Partners',
    summary:
      'Server, networking, industrial camera, PLC, and scanner OEMs certified for low-latency vision and factory-floor reliability.',
    bullets: [
      'Lenovo commercial endpoint, server, and edge compute supply',
      'RTSP/IP camera, PoE+ switch, and NGFW compatibility testing',
      'Lifecycle maintenance, staging, and replacement coverage',
    ],
  },
];

const FEATURED_PAGES = [
  {
    tag: 'Monitoring',
    title: 'Aindri IMS Vision Platform',
    desc: 'Turn existing CCTV and IP cameras into real-time AI operational monitoring.',
    to: '/products/aindri',
    cta: 'Explore Aindri',
    image: warehouseImg,
  },
  {
    tag: 'Security',
    title: 'Cybersecurity & Zero Trust',
    desc: 'Proactive 24/7 threat detection, identity, and endpoint protection.',
    to: '/solutions/cybersecurity',
    cta: 'Learn More',
    image: secuImg,
  },
  {
    tag: 'Industry',
    title: 'Manufacturing MES',
    desc: 'Live shop-floor visibility and Manufapp production intelligence.',
    to: '/industries/manufacturing',
    cta: 'Learn More',
    image: cctvImg,
  },
  {
    tag: 'Hospitality',
    title: 'Hospitality & Healthcare',
    desc: 'AI video analytics for guest safety, queues, and smarter operations.',
    to: '/industries/hospitality-healthcare',
    cta: 'Learn More',
    image: guestImg,
  },
  {
    tag: 'Cloud',
    title: 'Enterprise Cloud Solutions',
    desc: 'Scalable Azure, AWS, and hybrid infrastructure built for uptime.',
    to: '/cloud-solutions',
    cta: 'Explore Cloud',
    image: buildingImg,
  },
];

export const PartnersPage: React.FC = () => {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealTargets = document.querySelectorAll<HTMLElement>(
      '.partners-page .partners-section-header, .partners-page .alliance-card, .partners-page .partners-logo-tile, .partners-page .partners-apply__copy, .partners-page .partners-apply__card, .partners-page .partner-track-card, .partners-page .partners-recognition__box, .partners-page .partners-cta__banner, .partners-page .partners-explore__layout'
    );

    if (reduceMotion || typeof IntersectionObserver === 'undefined') return;

    let allianceCardIndex = 0;
    revealTargets.forEach((target, index) => {
      target.classList.add('partners-scroll-reveal');
      const delay = target.matches('.alliance-card')
        ? allianceCardIndex++ * 180
        : (index % 4) * 75;
      target.style.setProperty('--partners-reveal-delay', `${delay}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('partners-scroll-reveal--visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    revealTargets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const [partnerForm, setPartnerForm] = useState({
    fullName: '',
    email: '',
    company: '',
    phone: '',
    partnerType: 'Technology Alliance',
    message: '',
  });
  const [partnerSubmitting, setPartnerSubmitting] = useState(false);
  const [partnerStatus, setPartnerStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [partnerFeedback, setPartnerFeedback] = useState('');

  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPartnerSubmitting(true);
    setPartnerStatus('idle');
    setPartnerFeedback('');

    try {
      const res = await fetch(apiUrl('/api/contact/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: partnerForm.fullName.trim(),
          email: partnerForm.email.trim(),
          company: partnerForm.company.trim(),
          phone: partnerForm.phone.trim(),
          inquiry_type: 'general',
          subject: `Partner Inquiry — ${partnerForm.partnerType}`,
          message: `Partner Type: ${partnerForm.partnerType}\n\n${partnerForm.message.trim()}`,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Unable to submit your partner inquiry. Please try again.');
      }

      setPartnerStatus('success');
      setPartnerFeedback('Thank you! Our alliances team will reach out to you shortly.');
      setPartnerForm({
        fullName: '',
        email: '',
        company: '',
        phone: '',
        partnerType: 'Technology Alliance',
        message: '',
      });
    } catch (err) {
      setPartnerStatus('error');
      setPartnerFeedback(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
    } finally {
      setPartnerSubmitting(false);
    }
  };

  return (
    <main className="partners-page">
      {/* Hero */}
      <section className="partners-hero" aria-label="Sentr AI Partner Network">
        <div
          className="partners-hero__bg"
          style={{ backgroundImage: `url(${spaceImg})` }}
          aria-hidden="true"
        />
        <div className="partners-hero__overlay" aria-hidden="true" />
        <div className="partners-hero__dots" aria-hidden="true" />

        <div className="partners-container">
          <div className="partners-hero__inner">
            <h1 className="partners-hero__title">
              Technology Alliances &amp;{' '}
              <span className="partners-hero__accent">Partner Ecosystem</span>
            </h1>
            <p className="partners-hero__subtitle">
              Sentr AI collaborates with global cloud hyperscalers, enterprise hardware leaders, and industrial software innovators to deliver reliable, end-to-end infrastructure and AI monitoring deployments.
            </p>
          </div>
        </div>
      </section>

      {/* Confirmed Strategic Technology Alliances */}
      <section className="partners-alliances" aria-label="Confirmed Technology Alliances">
        <div className="partners-container">
          <div className="partners-alliances__header-row">
            <div className="partners-section-header">
              <h2 className="partners-section-title">Confirmed Technology Alliances</h2>
              <p className="partners-section-desc">
                Production cloud, hardware, database, and manufacturing platforms integrated across Sentr AI client deployments.
              </p>
            </div>
            <a href="#become-a-partner" className="partners-btn partners-btn--primary partners-alliances__cta">
              Become a Partner &rarr;
            </a>
          </div>

          <div className="partners-alliances__grid">
            {CONFIRMED_ALLIANCES.map((alliance) => (
              <article key={alliance.id} className="alliance-card alliance-card--logos-bottom">
                <span className="alliance-card__category">{alliance.category}</span>
                <h3 className="alliance-card__title">{alliance.name}</h3>
                <p className="alliance-card__desc">{alliance.description}</p>
                <div className="alliance-card__footer-row">
                  <Link to={alliance.linkTo} className="alliance-card__link">
                    {alliance.linkLabel}
                  </Link>
                  <div className="alliance-card__logos alliance-card__logos--bottom-right">
                    <img
                      src={alliance.logo}
                      alt={alliance.name}
                      className={alliance.id === 'manufapp' ? 'alliance-card__logo--cover' : 'alliance-card__logo'}
                      loading="lazy"
                    />
                    {alliance.secondaryLogo && (
                      <img
                        src={alliance.secondaryLogo}
                        alt="Microsoft 365"
                        className="alliance-card__logo-secondary"
                        loading="lazy"
                      />
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem & Alliance Partner Network Grid */}
      {/* PROVISIONAL_CONTENT: Unlabeled logos 1.webp and 3.webp–14.webp awaiting confirmed company names and permissions. */}
      <section className="partners-ecosystem" aria-label="Ecosystem Partners">
        <div
          className="partners-ecosystem__bg"
          style={{ backgroundImage: `url(${buildingImg})` }}
          aria-hidden="true"
        />
        <div className="partners-ecosystem__overlay" aria-hidden="true" />
        <div className="partners-container">
          <div className="partners-section-header">
            <h2 className="partners-section-title">Ecosystem &amp; Technology Partner Network</h2>
            <p className="partners-section-desc">
              Hardware, networking, security, and software vendors powering our customer deployments across India.
            </p>
          </div>

          <div className="partners-logo-grid">
            {PROVISIONAL_ALLIANCE_LOGOS.map((item) => (
              <div key={item.id} className="partners-logo-tile">
                <img src={item.logo} alt={item.label} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Partner Split Section (Text Left + Form Right) */}
      <section id="become-a-partner" className="partners-apply" aria-label="Become a Sentr AI Partner">
        <div className="partners-container">
          <div className="partners-apply__grid">
            {/* Left Copy */}
            <div className="partners-apply__copy">
              <h2 className="partners-apply__title">
                Build &amp; Grow With Our Partner Network
              </h2>
              <p className="partners-apply__desc">
                Join cloud hyperscalers, system integrators, cybersecurity vendors, and industrial OEMs delivering real-world AI monitoring, cloud infrastructure, and enterprise IT deployments across India.
              </p>

              <div className="partners-apply__people-wrap" aria-hidden="true">
                <div className="partners-apply__people">
                  <div className="partners-apply__person-slot">
                    <span className="partners-apply__person-circle" />
                    <img
                      src={ereImg}
                      alt=""
                      className="partners-apply__person partners-apply__person--left"
                      loading="lazy"
                    />
                  </div>
                  <div className="partners-apply__person-slot">
                    <span className="partners-apply__person-circle partners-apply__person-circle--alt" />
                    <img
                      src={ere1Img}
                      alt=""
                      className="partners-apply__person partners-apply__person--right"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="partners-apply__card">
              <h3 className="partners-apply__card-title">Become a Partner</h3>
              <p className="partners-apply__card-sub">
                Tell us about your organization and how you&apos;d like to collaborate.
              </p>

              <form onSubmit={handlePartnerSubmit} className="partners-apply__form">
                <div className="partners-apply__row">
                  <label className="partners-apply__field">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={partnerForm.fullName}
                      onChange={(e) => setPartnerForm({ ...partnerForm, fullName: e.target.value })}
                    />
                  </label>
                  <label className="partners-apply__field">
                    <span>Work Email *</span>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={partnerForm.email}
                      onChange={(e) => setPartnerForm({ ...partnerForm, email: e.target.value })}
                    />
                  </label>
                </div>

                <div className="partners-apply__row">
                  <label className="partners-apply__field">
                    <span>Company Name *</span>
                    <input
                      type="text"
                      required
                      placeholder="Organization name"
                      value={partnerForm.company}
                      onChange={(e) => setPartnerForm({ ...partnerForm, company: e.target.value })}
                    />
                  </label>
                  <label className="partners-apply__field">
                    <span>Phone</span>
                    <input
                      type="tel"
                      placeholder="+91 ..."
                      value={partnerForm.phone}
                      onChange={(e) => setPartnerForm({ ...partnerForm, phone: e.target.value })}
                    />
                  </label>
                </div>

                <label className="partners-apply__field">
                  <span>Partner Type</span>
                  <select
                    value={partnerForm.partnerType}
                    onChange={(e) => setPartnerForm({ ...partnerForm, partnerType: e.target.value })}
                  >
                    <option value="Technology Alliance">Technology Alliance</option>
                    <option value="System Integrator / Channel Partner">System Integrator / Channel Partner</option>
                    <option value="Industrial Hardware / OEM Partner">Industrial Hardware / OEM Partner</option>
                    <option value="Cloud & Managed Services Partner">Cloud &amp; Managed Services Partner</option>
                  </select>
                </label>

                <label className="partners-apply__field">
                  <span>How would you like to collaborate? *</span>
                  <textarea
                    rows={3}
                    required
                    placeholder="Share a brief overview of your offerings, target industries, or partnership goals..."
                    value={partnerForm.message}
                    onChange={(e) => setPartnerForm({ ...partnerForm, message: e.target.value })}
                  />
                </label>

                {partnerStatus === 'success' && (
                  <p className="partners-apply__msg partners-apply__msg--success" role="status">
                    {partnerFeedback}
                  </p>
                )}
                {partnerStatus === 'error' && (
                  <p className="partners-apply__msg partners-apply__msg--error" role="alert">
                    {partnerFeedback}
                  </p>
                )}

                <button
                  type="submit"
                  className="partners-apply__submit"
                  disabled={partnerSubmitting}
                >
                  {partnerSubmitting ? 'Submitting...' : 'Submit Partner Inquiry →'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Engagement Tracks */}
      {/* PROVISIONAL_CONTENT: Partner Engagement Tracks describe general collaboration models pending formal tier SLAs. */}
      <section className="partners-tracks" aria-label="Partner Engagement Tracks">
        <div
          className="partners-tracks__bg"
          style={{ backgroundImage: `url(${handshakeImg})` }}
          aria-hidden="true"
        />
        <div className="partners-tracks__overlay" aria-hidden="true" />
        <div className="partners-container">
          <div className="partners-section-header">
            <h2 className="partners-section-title">
              Partner Engagement Tracks
            </h2>
            <p className="partners-section-desc">
              Structured collaboration pathways for technology vendors, system integrators, and industrial OEMs.
            </p>
          </div>

          <div className="partners-tracks__grid">
            {PARTNER_TRACKS.map((track, idx) => {
              const isDark = idx === 1;
              return (
                <article
                  key={track.title}
                  className={`partner-track-card ${isDark ? 'partner-track-card--dark' : 'partner-track-card--light'}`}
                >
                  <h3>{track.title}</h3>
                  <p>{track.summary}</p>
                  <ul>
                    {track.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="partner-track-card__footer">
                    <a
                      href="#become-a-partner"
                      className="partner-track-card__arrow"
                      aria-label={`Apply for ${track.title}`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore Pages & Blog Showcase */}
      <section className="partners-explore" aria-label="Explore Sentr AI and Blog">
        <div className="partners-container">
          <div className="partners-explore__topbar">
            <span className="partners-explore__eyebrow">EXPLORE SENTR AI</span>
          </div>

          <div className="partners-explore__layout">
            {/* Left: Horizontally scrollable photo cards */}
            <div className="partners-explore__track">
              {FEATURED_PAGES.slice(0, 3).map((item) => (
                <Link key={item.to} to={item.to} className="partners-explore-card">
                  <div className="partners-explore-card__media">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="partners-explore-card__img"
                      loading="lazy"
                    />
                    <span className="partners-explore-card__tag">{item.tag}</span>
                  </div>
                  <div className="partners-explore-card__body">
                    <h3 className="partners-explore-card__title">{item.title}</h3>
                    <p className="partners-explore-card__desc">{item.desc}</p>
                    <span className="partners-explore-card__cta">
                      {item.cta} <span aria-hidden="true">&rarr;</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Right: Headline + Blog Highlight Card */}
            <aside className="partners-explore__side">
              <div className="partners-explore__intro">
                <h2 className="partners-explore__heading">
                  Real Solutions. Real Impact. A Smarter Future.
                </h2>
                <p className="partners-explore__sub">
                  Discover our platforms, industry deployments, and engineering insights across AI, cloud, and cybersecurity.
                </p>
                <Link to="/solutions" className="partners-explore__all-link">
                  View All Solutions <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>

              <div className="partners-blog-card">
                <h3 className="partners-blog-card__title">Stay Inspired. Read Our Blog.</h3>
                <p className="partners-blog-card__desc">
                  Explore practical articles on intelligent monitoring, enterprise cloud, cybersecurity, and modern IT from the Sentr AI team.
                </p>
                <div className="partners-blog-card__bar">
                  <span className="partners-blog-card__bar-label">Latest insights &amp; guides</span>
                  <Link to="/blog" className="partners-blog-card__btn">
                    Visit Blog &rarr;
                  </Link>
                </div>
                <div className="partners-blog-card__meta">
                  <Link to="/resources" className="partners-blog-card__meta-link">
                    Browse Knowledge Hub
                  </Link>
                  <span aria-hidden="true">&bull;</span>
                  <Link to="/company/about" className="partners-blog-card__meta-link">
                    About Sentr AI
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PartnersPage;
