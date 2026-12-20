import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './HospitalityHealthcarePage.css';
import wewImg from '../assets/solution/wew.webp';
import securityCameraGif from '../assets/Security Camera Scanning Crowd.gif';
import officeImg from '../assets/aindri/office.webp';
import asaImg from '../assets/manfuapp/asa.webp';
import girlImg from '../assets/aindri/girl.webp';
import rerImg from '../assets/solution/rer.webp';
import guestImg from '../assets/manfuapp/guest.webp';
import buildingImg from '../assets/solution/building.webp';
import oceanImg from '../assets/ocean.webp';
import warehouseBg from '../assets/aindri/warehouse.webp';
import mountainBg from '../assets/mountain.webp';
import ereImg from '../assets/people/ere.png';
import ere1Img from '../assets/people/ere1.png';

interface HospitalityPillar {
  id: string;
  tag: string;
  title: string;
  shortDesc: string;
  fullTitle: string;
  description: string;
  extraNote?: string;
  bullets: string[];
  image: string;
}

const HOSPITALITY_PILLARS: HospitalityPillar[] = [
  {
    id: 'safety',
    tag: 'Safety & Security',
    title: 'Enhanced Safety & Security',
    shortDesc: 'Real-time threat, hazard, and crowd monitoring.',
    fullTitle: 'Enhanced Safety and Security for Guests and Staff',
    description:
      'Create a safer environment with AI-powered monitoring that identifies potential security threats and alerts your team in real time.',
    bullets: [
      'Detect unauthorized access and suspicious activities.',
      'Identify smoke, fire, and potential safety hazards.',
      'Detect weapons and abandoned objects.',
      'Identify aggressive behavior and unusual activity.',
      'Monitor overcrowding in lobbies, swimming pools, and event spaces.',
      'Receive real-time alerts to support faster incident response.',
    ],
    image: asaImg,
  },
  {
    id: 'guest-experience',
    tag: 'Guest Experience',
    title: 'Personalized Guest Experiences',
    shortDesc: 'VIP recognition, LPR parking, and queue visibility.',
    fullTitle: 'Deliver Personalized Guest Experiences with AI',
    description:
      'Improve guest satisfaction while making better use of your available workforce.',
    bullets: [
      'Recognize VIP arrivals and notify relevant staff.',
      'Automate parking access through License Plate Recognition.',
      'Monitor queues and waiting times at reception areas.',
      'Analyze visitor demographics and movement patterns.',
      'Support personalized digital signage and guest communication.',
      'Gain insights into guest engagement and experience trends.',
    ],
    image: guestImg,
  },
  {
    id: 'operations',
    tag: 'Operations',
    title: 'Optimize Staff & Efficiency',
    shortDesc: 'Occupancy, traffic flow, and smart workforce planning.',
    fullTitle: 'Optimize Staff, Reduce Costs, and Improve Efficiency',
    description:
      'Turn video data into actionable insights that help your hospitality business make smarter operational decisions.',
    bullets: [
      'Monitor real-time occupancy across different property areas.',
      'Analyze visitor traffic and movement patterns.',
      'Optimize parking space utilization.',
      'Identify high-traffic areas and operational bottlenecks.',
      'Improve custodial scheduling based on area usage.',
      'Monitor service queues and staff response requirements.',
      'Generate insights to support better workforce planning.',
    ],
    image: girlImg,
  },
  {
    id: 'infrastructure',
    tag: 'Infrastructure',
    title: 'Existing Camera Value',
    shortDesc: 'Works with compatible IP cameras and VMS setups.',
    fullTitle: 'Maximize the Value of Your Existing Camera Infrastructure',
    description:
      'Upgrade your security capabilities without replacing your entire surveillance infrastructure. Sentr AI integrates intelligent video analytics with compatible existing IP cameras and video management systems (VMS), helping hospitality providers unlock greater value from their current investments.',
    bullets: [
      'Integrate with compatible existing IP cameras.',
      'Centralize monitoring across multiple locations.',
      'Scale analytics as your property grows.',
      'Reduce dependence on continuous manual monitoring.',
      'Access real-time alerts and historical video insights.',
      'Simplify security and operational management.',
    ],
    image: rerImg,
  },
];

const PLATFORM_FEATURES = [
  {
    title: 'Smarter Detection with Fewer False Alerts',
    desc: 'Improve monitoring accuracy through AI-powered contextual analysis that helps distinguish genuine security events from ordinary environmental activity.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Flexible and Scalable Deployment',
    desc: 'Deploy AI video analytics across properties of different sizes, from individual hotels to large hospitality groups with multiple locations.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    title: 'Advanced Forensic Video Search',
    desc: 'Find relevant events, people, vehicles, and objects across recorded footage using intelligent search capabilities, helping security teams investigate incidents more efficiently.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    title: 'Powerful AI Processing',
    desc: 'Analyze video feeds with advanced AI capabilities to identify important events, detect patterns, and generate meaningful operational insights.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
      </svg>
    ),
  },
  {
    title: 'Faster Search and Investigation',
    desc: 'Reduce the time spent manually reviewing hours of surveillance footage. Search historical video to locate relevant events and support faster investigations.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: 'Intelligent and Accurate Analytics',
    desc: 'Leverage AI-powered detection and classification to improve visibility across security, safety, and operational activities.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
];

const SHOWCASE_TITLE = 'Smarter Hospitality Starts with Intelligent Video Analytics';

export const HospitalityHealthcarePage: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState<string>(HOSPITALITY_PILLARS[0].id);
  const showcaseRef = useRef<HTMLElement | null>(null);
  const [showcaseInView, setShowcaseInView] = useState(false);
  const [typedCount, setTypedCount] = useState(SHOWCASE_TITLE.length);
  const overviewRef = useRef<HTMLElement | null>(null);
  const [overviewInView, setOverviewInView] = useState(false);
  const platformRef = useRef<HTMLDivElement | null>(null);
  const [platformInView, setPlatformInView] = useState(false);
  const exploreRef = useRef<HTMLDivElement | null>(null);
  const [exploreInView, setExploreInView] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const [bottomInView, setBottomInView] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const el = showcaseRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setShowcaseInView(true);
      setTypedCount(SHOWCASE_TITLE.length);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShowcaseInView(true);
          setTypedCount(0);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!showcaseInView || typedCount >= SHOWCASE_TITLE.length) return;
    const timer = window.setTimeout(() => {
      setTypedCount((prev) => prev + 1);
    }, 38);
    return () => window.clearTimeout(timer);
  }, [showcaseInView, typedCount]);

  useEffect(() => {
    const el = overviewRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setOverviewInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setOverviewInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = platformRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setPlatformInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setPlatformInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = exploreRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setExploreInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setExploreInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = bottomRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setBottomInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setBottomInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const activePillar =
    HOSPITALITY_PILLARS.find((p) => p.id === activePillarId) || HOSPITALITY_PILLARS[0];

  return (
    <main className="hh-page">
      {/* ── 1. EDITORIAL SPLIT HERO ── */}
      <section className="hh-hero">
        <div className="hh-container">
          <div className="hh-hero__grid">
            {/* Left Copy */}
            <div>
              <h1 className="hh-hero__title">
                Protect Your Guests. Improve Operations.{' '}
                <span className="hh-hero__title-accent">Deliver Exceptional Experiences.</span>
              </h1>
              <p className="hh-hero__lead">
                Transform your existing camera infrastructure into an intelligent security and operational management system with Sentr AI.
              </p>

              <div className="hh-hero__actions">
                <Link to="/company/contact" className="hh-btn-pill hh-btn-pill--primary">
                  Request a Demo
                </Link>
                <Link to="/products/aindri" className="hh-btn-pill hh-btn-pill--outline">
                  Explore Sentr AI Platform
                </Link>
              </div>
            </div>

            {/* Right 3-Image Monitoring & Hospitality Grid */}
            <div className="hh-hero__visual">
              <div className="hh-hero__grid-3">
                <div className="hh-hero__grid-card hh-hero__grid-card--tall">
                  <img
                    src={wewImg}
                    alt="AI Video Monitoring and Guest Detection"
                    className="hh-hero__grid-img"
                  />
                </div>
                <div className="hh-hero__grid-card">
                  <img
                    src={guestImg}
                    alt="Hospitality Guest Experience Intelligence"
                    className="hh-hero__grid-img"
                  />
                </div>
                <div className="hh-hero__grid-card">
                  <img
                    src={officeImg}
                    alt="Real-Time Hospitality Operations Monitoring"
                    className="hh-hero__grid-img"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SMARTER HOSPITALITY 4-CARD PHOTO SHOWCASE ── */}
      <section
        ref={showcaseRef}
        className="hh-showcase hh-showcase--bg"
        aria-label="Smarter Hospitality Video Analytics"
        style={{ backgroundImage: `url(${mountainBg})` }}
      >
        <div className="hh-showcase__overlay" aria-hidden="true" />
        <div className="hh-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hh-showcase__header">
            <div>
              <span className="hh-eyebrow">SMARTER HOSPITALITY</span>
              <h2 className="hh-showcase__title hh-showcase__title--typing" aria-label={SHOWCASE_TITLE}>
                <span className="hh-typing-spacer" aria-hidden="true">{SHOWCASE_TITLE}</span>
                <span className="hh-typing-live" aria-hidden="true">
                  {SHOWCASE_TITLE.slice(0, typedCount)}
                  {typedCount < SHOWCASE_TITLE.length && (
                    <span className="hh-typing-cursor">|</span>
                  )}
                </span>
              </h2>
            </div>
          </div>

          <div className={`hh-photo-grid-4 ${showcaseInView ? 'hh-photo-grid-4--wave' : ''}`}>
            {HOSPITALITY_PILLARS.map((pillar) => {
              const isActive = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`hh-photo-card ${pillar.id === 'infrastructure' ? 'hh-photo-card--blue' : ''} ${isActive ? 'hh-photo-card--active' : ''}`}
                >
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="hh-photo-card__img"
                    loading="lazy"
                  />
                  <div className="hh-photo-card__overlay">
                    <div className="hh-photo-card__top">
                      <span className="hh-photo-card__tag">{pillar.tag}</span>
                      <span className="hh-photo-card__arrow" aria-hidden="true">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </span>
                    </div>
                    <div>
                      <h3 className="hh-photo-card__title">{pillar.title}</h3>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Full Details */}
          <div
            className={`hh-pillar-detail ${activePillar.id === 'safety' ? 'hh-pillar-detail--blue' : ''}`}
            key={activePillar.id}
          >
            <div>
              <span
                className="hh-eyebrow"
                style={{ color: activePillar.id === 'safety' ? '#bfdbfe' : '#2563eb' }}
              >
                {activePillar.tag}
              </span>
              <h3 className="hh-pillar-detail__title">{activePillar.fullTitle}</h3>
              <p className="hh-pillar-detail__desc">{activePillar.description}</p>
            </div>
            <ul className="hh-pillar-detail__list">
              {activePillar.bullets.map((bullet) => (
                <li key={bullet} className="hh-pillar-detail__item">
                  <span className="hh-pillar-detail__dot" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── 3. HOSPITALITY VISION OVERVIEW SECTION ── */}
      <section ref={overviewRef} className="hh-overview" aria-label="Hospitality Vision Overview">
        <div className="hh-container">
          <div className="hh-overview__grid">
            <div className="hh-overview__media">
              <img
                src={securityCameraGif}
                alt="Security Camera Scanning Crowd"
                className="hh-overview__img"
                loading="lazy"
              />
            </div>
            <div className={`hh-overview__copy ${overviewInView ? 'hh-overview__copy--wave' : ''}`}>
              <div>
                <span className="hh-eyebrow" style={{ color: '#2563eb' }}>
                  END-TO-END PROPERTY INTELLIGENCE
                </span>
                <h2 className="hh-overview__title">
                  From Guest Arrival to Departure, Always Aware.
                </h2>
              </div>
              <p>
                The Sentr AI Vision Platform uses advanced AI-powered video analytics to help hotels, resorts, restaurants, and hospitality venues strengthen security, streamline daily operations, and deliver better guest experiences.
              </p>
              <p>
                From the moment guests arrive until they leave, Sentr AI continuously analyzes activity across your property to identify potential risks, monitor visitor movement, and provide actionable insights. Automate parking access with License Plate Recognition (LPR), identify VIP arrivals, monitor occupancy levels, manage queues, and detect unusual activities before they become serious incidents.
              </p>
              <div className="hh-overview__pills" style={{ marginTop: '0.35rem' }}>
                <span className="hh-overview__pill">LPR Parking Access</span>
                <span className="hh-overview__pill">VIP Arrival Alerts</span>
                <span className="hh-overview__pill">Queue &amp; Occupancy</span>
                <span className="hh-overview__pill">Existing IP Cameras</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. THE SENTR AI VISION PLATFORM (SPLIT HEADER + 6 CARDS) ── */}
      <section
        className="hh-platform hh-platform--bg"
        aria-label="The Sentr AI Vision Platform"
        style={{ backgroundImage: `url(${warehouseBg})` }}
      >
        <div className="hh-platform__overlay" aria-hidden="true" />
        <div className="hh-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="hh-platform__split-header">
            <div>
              <span className="hh-eyebrow">THE SENTR AI VISION PLATFORM</span>
              <h2 className="hh-platform__title">
                Intelligent Video Analytics. Faster Insights.{' '}
                <span className="hh-hero__title-accent">Better Decisions.</span>
              </h2>
            </div>
            <p className="hh-platform__lead">
              Sentr AI brings advanced AI-powered video analytics together in one intelligent platform, helping businesses move beyond traditional surveillance.
            </p>
          </div>

          <div
            ref={platformRef}
            className={`hh-platform__grid ${platformInView ? 'hh-platform__grid--drop' : ''}`}
          >
            {PLATFORM_FEATURES.map((feat, idx) => (
              <article
                key={feat.title}
                className="hh-feature-card"
                style={{ '--card-idx': idx } as React.CSSProperties}
              >
                <div className="hh-feature-card__icon" aria-hidden="true">
                  {feat.icon}
                </div>
                <div>
                  <h3 className="hh-feature-card__title">{feat.title}</h3>
                  <p className="hh-feature-card__desc">{feat.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. BOTTOM 3-CARD VISUAL BENTO + CTA ── */}
      <section className="hh-bottom" aria-label="Mission and Next Steps">
        <div className="hh-container">
          <div
            ref={bottomRef}
            className={`hh-bottom-grid-3 ${bottomInView ? 'hh-bottom-grid-3--drop' : ''}`}
          >
            {/* Card 1 */}
            <article className="hh-bottom-card">
              <img
                src={buildingImg}
                alt="One Platform Multiple AI Capabilities"
                className="hh-bottom-card__img"
                loading="lazy"
              />
              <div className="hh-bottom-card__overlay">
                <span className="hh-bottom-card__pill">Unified Ecosystem</span>
                <div>
                  <h3 className="hh-bottom-card__title">
                    One Platform. Multiple AI Capabilities.
                  </h3>
                  <p className="hh-bottom-card__desc">
                    Sentr AI brings intelligent video analytics into your existing security ecosystem, enabling hospitality providers to make their properties safer, smarter, and more efficient.
                  </p>
                </div>
              </div>
            </article>

            {/* Card 2 */}
            <article className="hh-bottom-card">
              <img
                src={oceanImg}
                alt="Our Mission"
                className="hh-bottom-card__img"
                loading="lazy"
              />
              <div className="hh-bottom-card__overlay">
                <span className="hh-bottom-card__pill">Our Mission</span>
                <div>
                  <h3 className="hh-bottom-card__title">
                    Safer &amp; Smarter Hospitality Experiences
                  </h3>
                  <p className="hh-bottom-card__desc">
                    To create a safer and smarter world through intelligent AI solutions that improve security, safety, operational efficiency, and everyday experiences.
                  </p>
                </div>
              </div>
            </article>

            {/* Card 3: Final CTA */}
            <article className="hh-bottom-card hh-bottom-card--blue-gradient">
              <div className="hh-bottom-card__overlay">
                <span className="hh-bottom-card__pill">Get Started</span>
                <div>
                  <h3 className="hh-bottom-card__title">
                    Transform Your Hospitality Operations with Sentr AI
                  </h3>
                  <p className="hh-bottom-card__desc">
                    Discover how AI-powered video intelligence can help your business improve security, enhance guest experiences, and operate more efficiently.
                  </p>
                  <div className="hh-bottom-card__actions">
                    <Link
                      to="/company/contact"
                      className="hh-bottom-pill-btn hh-bottom-pill-btn--light"
                    >
                      Request a Demo
                    </Link>
                    <Link
                      to="/products/aindri"
                      className="hh-bottom-pill-btn hh-bottom-pill-btn--ghost"
                    >
                      Explore Sentr AI Platform
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── 5. HORIZONTAL BENTO GRID: EXPLORE OTHER PAGES ── */}
      <section className="hh-explore-section" aria-label="Explore More from Sentr AI">
        <div className="hh-container">
          <div className="hh-explore-header">
            <span className="hh-eyebrow" style={{ color: '#2563eb' }}>
              EXPLORE SENTR AI
            </span>
            <h2 className="hh-explore-title">Discover More Across Our Platform</h2>
          </div>

          <div
            ref={exploreRef}
            className={`hh-explore-bento ${exploreInView ? 'hh-explore-bento--in' : ''}`}
          >
            {[
              {
                tag: 'Cloud',
                title: 'Cloud Solutions',
                desc: 'Scalable Azure & AWS infrastructure built for enterprise uptime.',
                cta: 'Explore Cloud Solutions',
                href: '/cloud-solutions',
                variant: 'dark',
                image: ereImg,
              },
              {
                tag: 'Security',
                title: 'Cybersecurity',
                desc: 'Proactive 24/7 threat monitoring, identity, and endpoint protection.',
                cta: 'Explore Security',
                href: '/solutions/cybersecurity',
                variant: 'light',
              },
              {
                tag: 'Industry',
                title: 'Manufacturing MES',
                desc: 'Real-time shop-floor visibility and Manufapp factory intelligence.',
                cta: 'Explore Manufacturing',
                href: '/industries/manufacturing',
                variant: 'light',
              },
              {
                tag: 'Team',
                title: 'Careers at Sentr AI',
                desc: 'Join engineers building practical AI, IoT, and security products.',
                cta: 'Explore Careers',
                href: '/company/careers',
                variant: 'tint',
              },
              {
                tag: 'Company',
                title: 'About Sentr AI',
                desc: 'Our mission, vision, technology alliances, and client stories.',
                cta: 'About Us',
                href: '/company/about',
                variant: 'blue',
                image: ere1Img,
              },
            ].map((item, idx) => (
              <Link
                key={item.title}
                to={item.href}
                className={`hh-explore-card hh-explore-card--${item.variant}`}
                style={{ '--explore-idx': idx } as React.CSSProperties}
              >
                <div className="hh-explore-card__top">
                  <span className="hh-explore-card__tag">{item.tag}</span>
                  <span className="hh-explore-card__arrow" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </div>
                <div>
                  <h3 className="hh-explore-card__title">{item.title}</h3>
                  <p className="hh-explore-card__desc">{item.desc}</p>
                </div>
                <span className="hh-explore-card__cta">{item.cta} &rarr;</span>
                {'image' in item && item.image && (
                  <img
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    className="hh-explore-card__corner-img"
                    loading="lazy"
                  />
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
