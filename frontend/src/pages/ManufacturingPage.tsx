import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './ManufacturingPage.css';
import './HospitalityHealthcarePage.css';
import aavImg from '../assets/cloud solutions/aav.webp';
import slateImg from '../assets/manfuapp/slate.webp';
import img2 from '../assets/manfuapp/2.webp';
import warehouseImg from '../assets/aindri/warehouse.webp';
import iotImg from '../assets/solution/iot.webp';
import cctvImg from '../assets/cctv.webp';
import ereImg from '../assets/people/ere.png';
import ere1Img from '../assets/people/ere1.png';

// Stylized step numbers matching reference image
import step01Gray from '../assets/manfuapp/step-01-gray.webp';
import step01Blue from '../assets/manfuapp/step-01-blue.webp';
import step02Gray from '../assets/manfuapp/step-02-gray.webp';
import step02Blue from '../assets/manfuapp/step-02-blue.webp';
import step03Gray from '../assets/manfuapp/step-03-gray.webp';
import step03Blue from '../assets/manfuapp/step-03-blue.webp';
import step04Gray from '../assets/manfuapp/step-04-gray.webp';
import step04Blue from '../assets/manfuapp/step-04-blue.webp';

const FULL_HERO_SUBTITLE =
  'Manufapp collects data from your machines and teams in real time, so you can fix problems early and run production with confidence.';

interface ModuleCard {
  id: string;
  number: string;
  title: string;
  desc: string;
  tag: string;
  icon: React.ReactNode;
  image?: string;
}

const factoryModules: ModuleCard[] = [
  {
    id: 'inventory',
    number: '01',
    title: 'Inventory',
    desc: 'See stock levels live. Avoid overstock and shortages.',
    tag: 'Real-Time Stock',
    image: warehouseImg,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    id: 'production-management',
    number: '02',
    title: 'Production Management',
    desc: 'Track output, machine use and downtime. Cut manual work.',
    tag: 'Live Telemetry',
    image: iotImg,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    id: 'planning-scheduling',
    number: '03',
    title: 'Planning and Scheduling',
    desc: 'Plan work orders from live data and keep timelines on track.',
    tag: 'Live Work Orders',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: 'order-management',
    number: '04',
    title: 'Order Management',
    desc: 'Follow each order from creation to delivery.',
    tag: 'Order Tracking',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    id: 'quality-inspection',
    number: '05',
    title: 'Quality and Inspection',
    desc: 'Digitize checks for incoming material, in-process work and final products.',
    tag: 'Digitized Checks',
    image: cctvImg,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'tool-management',
    number: '06',
    title: 'Tool Management',
    desc: 'Track tool use and maintenance, so tools last longer and are replaced on time.',
    tag: 'Tool Lifecycle',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    id: 'purchase',
    number: '07',
    title: 'Purchase',
    desc: 'Automate purchase steps and vendor handling.',
    tag: 'Vendor Automation',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
    ),
  },
  {
    id: 'maintenance',
    number: '08',
    title: 'Maintenance',
    desc: 'Study downtime patterns, plan maintenance and reduce breakdowns.',
    tag: 'Breakdown Prevention',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    id: 'subcontracting',
    number: '09',
    title: 'Subcontracting',
    desc: 'Follow outsourced work step by step.',
    tag: 'Outsourced Tracking',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

const pipelineSteps = [
  {
    num: '01',
    grayImg: step01Gray,
    blueImg: step01Blue,
    isActive: false,
    title: 'Easy Data Connection',
    desc: 'Connect your factory machines, energy meters, sensors, and cameras without making major changes to your existing setup.',
  },
  {
    num: '02',
    grayImg: step02Gray,
    blueImg: step02Blue,
    isActive: true, // highlighted in vibrant royal blue per reference image
    title: 'Real-Time Monitoring',
    desc: 'Collect and process factory data instantly, right where it is generated. The system continues working even if the internet connection goes down.',
  },
  {
    num: '03',
    grayImg: step03Gray,
    blueImg: step03Blue,
    isActive: false,
    title: 'Instant Alerts & Actions',
    desc: 'Get alerts and automatically take action when a problem is detected—before a small issue becomes a major shutdown.',
  },
  {
    num: '04',
    grayImg: step04Gray,
    blueImg: step04Blue,
    isActive: false,
    title: 'One Complete View',
    desc: "See your entire factory's performance in one place on TVs, tablets, or mobile devices. Important data can also be automatically shared with your ERP system.",
  },
];

export const ManufacturingPage: React.FC = () => {
  const [displayedSubtitle, setDisplayedSubtitle] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);

  // Stats counting animation
  const statsRef = useRef<HTMLElement>(null);
  const [hasAnimatedStats, setHasAnimatedStats] = useState(false);
  const [statDowntime, setStatDowntime] = useState(0);
  const [statAlertSpeed, setStatAlertSpeed] = useState(0);
  const [statOeeMin, setStatOeeMin] = useState(0);
  const [statOeeMax, setStatOeeMax] = useState(0);
  const [statVisibility, setStatVisibility] = useState(0);

  // "What is an MES?" scroll-triggered animation
  const mesOverviewRef = useRef<HTMLElement>(null);
  const [mesOverviewInView, setMesOverviewInView] = useState(false);

  // "Our modules" scroll-triggered number-wise drop-down animation
  const modulesRef = useRef<HTMLDivElement>(null);
  const [modulesInView, setModulesInView] = useState(false);

  // "Explore Sentr AI" bento scroll-triggered minimal animation
  const exploreRef = useRef<HTMLDivElement>(null);
  const [exploreInView, setExploreInView] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // IntersectionObserver for "What is an MES?" section
  useEffect(() => {
    const el = mesOverviewRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setMesOverviewInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMesOverviewInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // IntersectionObserver for "Our modules" number-wise drop-down animation
  useEffect(() => {
    const el = modulesRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setModulesInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setModulesInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.02, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // IntersectionObserver for "Explore Sentr AI" bento minimal fade-up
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

  // IntersectionObserver to trigger counting animation on scroll
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setHasAnimatedStats(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setHasAnimatedStats(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  // Smooth counting animation once scrolled into view
  useEffect(() => {
    if (!hasAnimatedStats) return;

    let animId: number;
    const startTime = performance.now();
    const duration = 1600;

    const updateCounters = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth exponential ease-out
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      setStatDowntime(Math.round(ease * 35));
      setStatAlertSpeed(Math.round(ease * 30));
      setStatOeeMin(Math.round(ease * 15));
      setStatOeeMax(Math.round(ease * 20));
      setStatVisibility(Math.round(ease * 100));

      if (progress < 1) {
        animId = requestAnimationFrame(updateCounters);
      }
    };

    animId = requestAnimationFrame(updateCounters);
    return () => cancelAnimationFrame(animId);
  }, [hasAnimatedStats]);

  // Subtitle typing animation
  useEffect(() => {
    let currentIndex = 0;
    let timeoutId: number;

    const typeNextChar = () => {
      if (currentIndex < FULL_HERO_SUBTITLE.length) {
        currentIndex++;
        setDisplayedSubtitle(FULL_HERO_SUBTITLE.slice(0, currentIndex));
        const char = FULL_HERO_SUBTITLE[currentIndex - 1];
        const delay = char === '.' ? 180 : char === ',' ? 90 : 16;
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

  const scrollToModules = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('modules');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="mfg-page">
      {/* ── 1. HERO SECTION ── */}
      <section className="mfg-hero" aria-label="Smart Manufacturing Hero">
        {/* Full Hero Background image using aav.png */}
        <div
          className="mfg-hero__bg"
          style={{
            backgroundImage: `url(${aavImg})`,
          }}
          aria-hidden="true"
        />
        {/* Pure neutral dimming overlay (strictly normal dimness, zero blue screen) */}
        <div className="mfg-hero__overlay" aria-hidden="true" />

        <div className="mfg-container">
          <div className="mfg-hero__inner">
            <div className="mfg-hero__content">
              <h1 className="mfg-hero__title">
                See your whole factory,{' '}
                <span className="mfg-hero__title-accent">
                  live
                  <span className="mfg-hero__live-dot" aria-hidden="true" />
                </span>
              </h1>

              <p className="mfg-hero__subtitle" aria-label={FULL_HERO_SUBTITLE}>
                {displayedSubtitle}
                <span
                  className={`mfg-typing-cursor ${isTypingDone ? 'mfg-typing-cursor--done' : ''}`}
                  aria-hidden="true"
                />
              </p>

              <div className="mfg-hero__actions">
                <Link to="/company/contact" className="mfg-btn-primary">
                  Book a free demo
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>

                <a href="#modules" onClick={scrollToModules} className="mfg-btn-secondary">
                  Explore modules
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. WHAT IS AN MES? SECTION (WHITE THEME WITH SIDE-BY-SIDE SLATE ARCHITECTURE IMAGE) ── */}
      <section
        ref={mesOverviewRef}
        className={`mfg-mes-overview ${mesOverviewInView ? 'mfg-mes-overview--animate' : ''}`}
        aria-label="What is an MES"
      >
        <div className="mfg-container">
          <div className="mfg-mes-overview__grid">
            {/* Left Content: Text & 4 Pillars */}
            <div className="mfg-mes-overview__content">
              <span className="mfg-mes-overview__badge">MANUFACTURING EXECUTION SYSTEM</span>
              <h2 className="mfg-mes-overview__title">
                What is an MES?
              </h2>
              <p className="mfg-mes-overview__lead">
                A Manufacturing Execution System (MES) is the layer between your machines and your business software. It tracks what is being made, how well it is going and what is stopping it, all in real time.
              </p>
              <p className="mfg-mes-overview__desc">
                Manufapp covers production, quality, inventory and machines in one system. It works for a single plant or for many.
              </p>

              {/* 4 Pillars Highlighted from the text */}
              <div className="mfg-mes-pillars">
                <div className="mfg-mes-pillar-item">
                  <div className="mfg-mes-pillar-item__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="mfg-mes-pillar-item__name">Production</h4>
                    <p className="mfg-mes-pillar-item__sub">Output, cycle times &amp; OEE</p>
                  </div>
                </div>

                <div className="mfg-mes-pillar-item">
                  <div className="mfg-mes-pillar-item__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="mfg-mes-pillar-item__name">Quality</h4>
                    <p className="mfg-mes-pillar-item__sub">Defects, scrap &amp; inspection</p>
                  </div>
                </div>

                <div className="mfg-mes-pillar-item">
                  <div className="mfg-mes-pillar-item__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="mfg-mes-pillar-item__name">Inventory</h4>
                    <p className="mfg-mes-pillar-item__sub">WIP, batch lots &amp; raw materials</p>
                  </div>
                </div>

                <div className="mfg-mes-pillar-item">
                  <div className="mfg-mes-pillar-item__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="mfg-mes-pillar-item__name">Machines</h4>
                    <p className="mfg-mes-pillar-item__sub">Telemetry, uptime &amp; health</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Media: Slate Architecture Image right next to What is an MES */}
            <div className="mfg-mes-overview__media">
              <div className="mfg-mes-image-frame">
                <img
                  src={slateImg}
                  alt="Manufapp MES System Overview"
                  className="mfg-mes-image"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. OUR MODULES SECTION (BENTO GRID DESIGN ON WHITE BACKGROUND - REF IMAGE MATCH) ── */}
      <section id="modules" className="mfg-modules-section" aria-label="Our Modules">
        <div className="mfg-container">
          <div className="mfg-modules-header">
            <h2 className="mfg-modules-header__title">
              Our modules
            </h2>
            <p className="mfg-modules-header__desc">
              Manufapp covers production, quality, inventory, and operations in one unified system. Everything you need to eliminate blind spots and run production with confidence.
            </p>
          </div>

          <div
            ref={modulesRef}
            className={`mfg-bento-grid ${modulesInView ? 'mfg-bento-grid--drop' : ''}`}
          >
            {/* ── LEFT BENTO COLUMN: Badge + 2x2 Grid (01-04) + Wide Featured Dark Card (05) ── */}
            <div className="mfg-bento-col mfg-bento-col--left">
              <div className="mfg-bento-pill-badge">
                <span>For Shop Floor &amp; Operations</span>
              </div>

              <div className="mfg-bento-2x2">
                {factoryModules.slice(0, 4).map((mod, idx) => (
                  <article
                    key={mod.id}
                    className="mfg-bento-card"
                    style={{ '--mod-seq': idx } as React.CSSProperties}
                  >
                    <div className="mfg-bento-card__header">
                      <div className="mfg-bento-card__stat-wrap">
                        <span className="mfg-bento-card__num">{mod.number}</span>
                        {mod.image && (
                          <div className="mfg-bento-card__thumb-chip" aria-hidden="true">
                            <img src={mod.image} alt="" className="mfg-bento-card__thumb-img" />
                          </div>
                        )}
                      </div>
                      <div className="mfg-bento-card__circle-btn" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </div>
                    </div>

                    <div className="mfg-bento-card__body">
                      <h3 className="mfg-bento-card__title">{mod.title}</h3>
                      <p className="mfg-bento-card__desc">{mod.desc}</p>
                    </div>

                    <div className="mfg-bento-card__footer">
                      <span className="mfg-bento-card__tag">{mod.tag}</span>
                      <Link to="/company/contact" className="mfg-bento-card__explore" aria-label={`Explore ${mod.title}`}>
                        <span>Explore</span>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {/* Module 05: Quality & Inspection (Featured Wide Dark Card spanning the bottom of left column) */}
              <article
                className="mfg-bento-dark-card mfg-bento-dark-card--wide"
                style={{ '--mod-seq': 4 } as React.CSSProperties}
              >
                <div className="mfg-bento-dark-card__header">
                  <div className="mfg-bento-card__stat-wrap">
                    <span className="mfg-bento-dark-card__num">{factoryModules[4].number}</span>
                    {factoryModules[4].image && (
                      <div className="mfg-bento-card__thumb-chip mfg-bento-card__thumb-chip--dark" aria-hidden="true">
                        <img src={factoryModules[4].image} alt="" className="mfg-bento-card__thumb-img" />
                      </div>
                    )}
                    <span className="mfg-bento-dark-card__pill">AI Inspection &amp; Compliance</span>
                  </div>
                  <div className="mfg-bento-dark-card__circle-btn" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </div>
                </div>

                <div className="mfg-bento-dark-card__body">
                  <h3 className="mfg-bento-dark-card__title">{factoryModules[4].title}</h3>
                  <p className="mfg-bento-dark-card__desc">{factoryModules[4].desc}</p>
                </div>

                <div className="mfg-bento-dark-card__footer">
                  <span className="mfg-bento-dark-card__tag">{factoryModules[4].tag}</span>
                  <Link to="/company/contact" className="mfg-bento-dark-card__explore" aria-label={`Explore ${factoryModules[4].title}`}>
                    <span>Explore</span>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </article>
            </div>

            {/* ── RIGHT BENTO COLUMN: Badge + Top Banner (2.png) + 2x2 Grid (06-09) ── */}
            <div className="mfg-bento-col mfg-bento-col--right">
              <div className="mfg-bento-pill-badge">
                <span>For Plant Managers &amp; Leadership</span>
              </div>

              {/* Top Banner with 2.png */}
              <div
                className="mfg-bento-banner"
                style={{ '--mod-seq': 4.5 } as React.CSSProperties}
              >
                <img src={img2} alt="Real-time plant operator and supervisor mobile interface" className="mfg-bento-banner__img" />
                <div className="mfg-bento-banner__overlay">
                  <div className="mfg-bento-banner__caption">
                    <h4 className="mfg-bento-banner__title">Live Shop-Floor &amp; Mobile Interface</h4>
                    <p className="mfg-bento-banner__desc">Real-time alerts, operator checklists, and machine health on mobile and tablet displays.</p>
                  </div>
                </div>
              </div>

              {/* 2x2 Grid of Modules 06, 07, 08, 09 */}
              <div className="mfg-bento-2x2">
                {/* Module 06: Tool Management */}
                <article
                  className="mfg-bento-card"
                  style={{ '--mod-seq': 5 } as React.CSSProperties}
                >
                  <div className="mfg-bento-card__header">
                    <span className="mfg-bento-card__num">{factoryModules[5].number}</span>
                    <div className="mfg-bento-card__circle-btn" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </div>
                  </div>

                  <div className="mfg-bento-card__body">
                    <h3 className="mfg-bento-card__title">{factoryModules[5].title}</h3>
                    <p className="mfg-bento-card__desc">{factoryModules[5].desc}</p>
                  </div>

                  <div className="mfg-bento-card__footer">
                    <span className="mfg-bento-card__tag">{factoryModules[5].tag}</span>
                    <Link to="/company/contact" className="mfg-bento-card__explore" aria-label={`Explore ${factoryModules[5].title}`}>
                      <span>Explore</span>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </article>

                {/* Module 07: Purchase (Accent Sentr AI Blue) */}
                <article
                  className="mfg-bento-accent-card mfg-bento-accent-card--blue"
                  style={{ '--mod-seq': 6 } as React.CSSProperties}
                >
                  <div className="mfg-bento-accent-card__top">
                    <span className="mfg-bento-accent-card__num">{factoryModules[6].number}</span>
                    <div className="mfg-bento-accent-card__circle" aria-hidden="true">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </div>
                  </div>
                  <div className="mfg-bento-accent-card__body">
                    <h3 className="mfg-bento-accent-card__title">{factoryModules[6].title}</h3>
                    <p className="mfg-bento-accent-card__desc">{factoryModules[6].desc}</p>
                  </div>
                  <div className="mfg-bento-accent-card__footer">
                    <span className="mfg-bento-accent-card__tag">{factoryModules[6].tag}</span>
                    <Link to="/company/contact" className="mfg-bento-accent-card__link" aria-label={`Explore ${factoryModules[6].title}`}>
                      <span>Explore</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </article>

                {/* Module 08: Maintenance (Accent Sky/Cyan) */}
                <article
                  className="mfg-bento-accent-card mfg-bento-accent-card--cyan"
                  style={{ '--mod-seq': 7 } as React.CSSProperties}
                >
                  <div className="mfg-bento-accent-card__top">
                    <span className="mfg-bento-accent-card__num">{factoryModules[7].number}</span>
                    <div className="mfg-bento-accent-card__circle" aria-hidden="true">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </div>
                  </div>
                  <div className="mfg-bento-accent-card__body">
                    <h3 className="mfg-bento-accent-card__title">{factoryModules[7].title}</h3>
                    <p className="mfg-bento-accent-card__desc">{factoryModules[7].desc}</p>
                  </div>
                  <div className="mfg-bento-accent-card__footer">
                    <span className="mfg-bento-accent-card__tag">{factoryModules[7].tag}</span>
                    <Link to="/company/contact" className="mfg-bento-accent-card__link" aria-label={`Explore ${factoryModules[7].title}`}>
                      <span>Explore</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </article>

                {/* Module 09: Subcontracting (Accent Indigo) */}
                <article
                  className="mfg-bento-accent-card mfg-bento-accent-card--indigo"
                  style={{ '--mod-seq': 8 } as React.CSSProperties}
                >
                  <div className="mfg-bento-accent-card__top">
                    <span className="mfg-bento-accent-card__num">{factoryModules[8].number}</span>
                    <div className="mfg-bento-accent-card__circle" aria-hidden="true">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </div>
                  </div>
                  <div className="mfg-bento-accent-card__body">
                    <h3 className="mfg-bento-accent-card__title">{factoryModules[8].title}</h3>
                    <p className="mfg-bento-accent-card__desc">{factoryModules[8].desc}</p>
                  </div>
                  <div className="mfg-bento-accent-card__footer">
                    <span className="mfg-bento-accent-card__tag">{factoryModules[8].tag}</span>
                    <Link to="/company/contact" className="mfg-bento-accent-card__link" aria-label={`Explore ${factoryModules[8].title}`}>
                      <span>Explore</span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. LIVE DASHBOARDS & OUTCOMES SHOWCASE (REDESIGNED AS PER REFERENCE IMAGE) ── */}
      <section ref={statsRef} className="mfg-dash-showcase-section" aria-label="Live Dashboards and Factory Outcomes">
        <div className="mfg-container">
          <div className="mfg-dash-showcase-grid">
            {/* Left Feature Card: Live Dashboards Card matching the reference image dark card */}
            <div className="mfg-dash-showcase-card">
              <div className="mfg-dash-showcase-card__header">
                <span className="mfg-dash-showcase-card__num">10</span>
                <span className="mfg-dash-showcase-card__badge">Unified Metrics</span>
              </div>

              <div className="mfg-dash-showcase-card__body">
                <h3 className="mfg-dash-showcase-card__title">
                  Live dashboards
                </h3>
                <p className="mfg-dash-showcase-card__desc">
                  See key numbers like OEE, downtime and defect rates in one simple view. Connect real-time shop-floor telemetry directly to decision making.
                </p>
                <Link to="/company/contact" className="mfg-dash-showcase-card__btn" aria-label="Explore Live Dashboards">
                  <span>Explore</span>
                  <div className="mfg-dash-showcase-card__btn-circle" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              </div>

              {/* Bottom Brand indicator matching reference image style */}
              <div className="mfg-dash-showcase-card__footer">
                <div className="mfg-dash-showcase-card__brand-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="7" cy="12" r="4" />
                    <circle cx="17" cy="12" r="4" />
                    <line x1="7" y1="8" x2="17" y2="8" />
                    <line x1="7" y1="16" x2="17" y2="16" />
                  </svg>
                </div>
                <div className="mfg-dash-showcase-card__brand-info">
                  <span className="mfg-dash-showcase-card__brand-title">Manufapp Core</span>
                  <span className="mfg-dash-showcase-card__brand-sub">Real-Time Factory Suite</span>
                </div>
              </div>
            </div>

            {/* Right Stack: 4 Gradient Outcome Pills matching reference image */}
            <div className="mfg-dash-pills-col">
              {/* Pill 1: Coral / Orange Gradient */}
              <div className="mfg-dash-pill mfg-dash-pill--coral">
                <div className="mfg-dash-pill__icon-wrap" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="mfg-dash-pill__content">
                  <div className="mfg-dash-pill__val">
                    {hasAnimatedStats ? `${statDowntime}%` : '0%'}
                  </div>
                  <div className="mfg-dash-pill__lbl">
                    Reduction in Unplanned Downtime
                  </div>
                </div>
                <div className="mfg-dash-pill__arrow" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>

              {/* Pill 2: Sky Blue Gradient */}
              <div className="mfg-dash-pill mfg-dash-pill--sky">
                <div className="mfg-dash-pill__icon-wrap" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <div className="mfg-dash-pill__content">
                  <div className="mfg-dash-pill__val">
                    {hasAnimatedStats ? `<${statAlertSpeed}s` : '<0s'}
                  </div>
                  <div className="mfg-dash-pill__lbl">
                    Micro-Stoppage Alert Speed
                  </div>
                </div>
                <div className="mfg-dash-pill__arrow" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>

              {/* Pill 3: Purple / Violet Gradient */}
              <div className="mfg-dash-pill mfg-dash-pill--purple">
                <div className="mfg-dash-pill__icon-wrap" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v4" />
                    <path d="m4.93 4.93 2.83 2.83" />
                    <path d="M2 12h4" />
                    <path d="m4.93 19.07 2.83-2.83" />
                    <path d="M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />
                    <path d="m14 10 4-4" />
                  </svg>
                </div>
                <div className="mfg-dash-pill__content">
                  <div className="mfg-dash-pill__val">
                    {hasAnimatedStats ? `${statOeeMin}-${statOeeMax}%` : '0-0%'}
                  </div>
                  <div className="mfg-dash-pill__lbl">
                    Overall Equipment Effectiveness (OEE) Gain
                  </div>
                </div>
                <div className="mfg-dash-pill__arrow" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>

              {/* Pill 4: Indigo / Royal Blue Gradient */}
              <div className="mfg-dash-pill mfg-dash-pill--indigo">
                <div className="mfg-dash-pill__icon-wrap" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
                <div className="mfg-dash-pill__content">
                  <div className="mfg-dash-pill__val">
                    {hasAnimatedStats ? `${statVisibility}%` : '0%'}
                  </div>
                  <div className="mfg-dash-pill__lbl">
                    Real-Time Line Visibility
                  </div>
                </div>
                <div className="mfg-dash-pill__arrow" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. HOW IT WORKS (MACHINE TO DASHBOARD) ── */}
      <section className="mfg-pipeline-section" aria-label="How Manufapp Connects Your Factory">
        <div className="mfg-container">
          <div className="mfg-section-header mfg-section-header--center">
            <span className="mfg-section-header__badge">SEAMLESS INTEGRATION</span>
            <h2 className="mfg-section-header__title">
              From Shop-Floor Machines to Executive Dashboards
            </h2>
            <p className="mfg-section-header__desc">
              Connect legacy machines, modern CNCs, PLCs, and optical sensors into one synchronized data pipeline with zero production halt.
            </p>
          </div>

          <div className="mfg-pipeline-grid">
            {pipelineSteps.map((step) => (
              <div
                key={step.num}
                className={`mfg-pipeline-step ${step.isActive ? 'mfg-pipeline-step--active' : ''}`}
              >
                <div className="mfg-pipeline-step__num-wrap">
                  <img
                    src={step.grayImg}
                    alt={step.num}
                    className="mfg-pipeline-step__num-img mfg-pipeline-step__num-img--gray"
                    loading="lazy"
                  />
                  <img
                    src={step.blueImg}
                    alt={step.num}
                    className="mfg-pipeline-step__num-img mfg-pipeline-step__num-img--blue"
                    loading="lazy"
                  />
                </div>
                <h3 className="mfg-pipeline-step__title">{step.title}</h3>
                <p className="mfg-pipeline-step__desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. EXPLORE SENTR AI BENTO GRID ── */}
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
