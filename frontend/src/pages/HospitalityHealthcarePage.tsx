import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './HospitalityHealthcarePage.css';
import hospitalityHeroVideo from '../assets/solution/hospitality-hero.mp4';
import securityCameraGif from '../assets/Security Camera Scanning Crowd.gif';
import hhSafetyImg from '../assets/hospitality/safety-indian.webp';
import hhGuestImg from '../assets/hospitality/guest-indian.webp';
import hhOperationsImg from '../assets/hospitality/operations-indian.webp';
import hhInfrastructureImg from '../assets/hospitality/infrastructure-indian.webp';
import buildingImg from '../assets/solution/building.webp';
import oceanImg from '../assets/ocean.webp';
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
    shortDesc: 'Spot risks and hazards right away.',
    fullTitle: 'Keep Guests and Staff Safe',
    description:
      'Get instant alerts when something unusual happens so your team can act fast.',
    bullets: [
      'Spot unauthorized entry and unusual activity.',
      'Detect smoke, fire, and safety hazards.',
      'Flag weapons or unattended bags.',
      'Alert staff when areas get too crowded.',
    ],
    image: hhSafetyImg,
  },
  {
    id: 'guest-experience',
    tag: 'Guest Experience',
    title: 'Personalized Guest Experiences',
    shortDesc: 'Faster check-ins and smoother arrivals.',
    fullTitle: 'Give Guests a Better Experience',
    description:
      'Reduce wait times and help staff greet every guest smoothly.',
    bullets: [
      'Alert staff when VIP guests arrive.',
      'Automate parking with number plate reading.',
      'Track lobby wait times and queues.',
      'Spot peak hours to plan service better.',
    ],
    image: hhGuestImg,
  },
  {
    id: 'operations',
    tag: 'Operations',
    title: 'Optimize Staff & Efficiency',
    shortDesc: 'Manage crowds and staff with ease.',
    fullTitle: 'Run Daily Operations Smoothly',
    description:
      'Use live camera insights to place staff where they are needed most.',
    bullets: [
      'See live crowd levels across your property.',
      'Spot busy zones and slow bottlenecks.',
      'Plan cleaning and housekeeping by usage.',
      'Use staff hours more efficiently.',
    ],
    image: hhOperationsImg,
  },
  {
    id: 'infrastructure',
    tag: 'Infrastructure',
    title: 'Existing Camera Value',
    shortDesc: 'Works with the cameras you already own.',
    fullTitle: 'Use Your Current Cameras',
    description:
      'Add smart AI monitoring without buying new cameras or rewiring your building.',
    bullets: [
      'Connects to existing IP cameras.',
      'Monitor all sites from one dashboard.',
      'Less manual screen-watching for staff.',
      'Get instant alerts and saved event clips.',
    ],
    image: hhInfrastructureImg,
  },
];

const PLATFORM_FEATURES = [
  {
    title: 'Fewer False Alerts',
    desc: 'Spot real issues and filter out everyday noise.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Easy to Scale',
    desc: 'Run on one hotel or across multiple locations.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    title: 'Smart Video Search',
    desc: 'Find people, vehicles, or objects in seconds.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    title: 'Live AI Insights',
    desc: 'Turn camera feeds into instant alerts and trends.',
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
    title: 'Faster Reviews',
    desc: 'Skip hours of manual CCTV scrubbing.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    title: 'Accurate Tracking',
    desc: 'Clear visibility across safety and daily work.',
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

            {/* Right Hero Video */}
            <div className="hh-hero__visual">
              <div className="hh-hero__video-card">
                <video
                  src={hospitalityHeroVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="hh-hero__video"
                  aria-label="Hospitality AI Video Monitoring"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. HOSPITALITY VISION OVERVIEW SECTION ── */}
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

      {/* ── 3. SMARTER HOSPITALITY 4-CARD PHOTO SHOWCASE ── */}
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
                  className={`hh-photo-card ${isActive ? 'hh-photo-card--active' : ''}`}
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

      {/* ── 3. THE SENTR AI VISION PLATFORM (SPLIT HEADER + 6 CARDS) ── */}
      <section
        className="hh-platform hh-platform--bg"
        aria-label="The Sentr AI Vision Platform"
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
              One smart video platform to help you move beyond basic CCTV.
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
                title: 'Industrial Operations',
                desc: 'Plant-wide visibility, video monitoring, and unified OT/IT security.',
                cta: 'Explore Operations',
                href: '/industries/industrial-operations',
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
