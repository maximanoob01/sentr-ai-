import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getIndustryBySlug } from '../data/industriesData';
import { NotFoundPage } from './NotFoundPage';
import './IndustryDetailPage.css';
import cctvImg from '../assets/aindri/cctv.webp';
import iotImg from '../assets/solution/iot.webp';
import secuImg from '../assets/solution/secu.webp';
import dispatchDiscrepanciesImg from '../assets/industries/dispatch-discrepancies.png';
import safetyHazardsImg from '../assets/industries/safety-hazards.png';
import stockCountsImg from '../assets/industries/stock-counts.png';
import blindSpotsImg from '../assets/industries/blind-spots.png';
import fragmentedSystemsImg from '../assets/industries/fragmented-systems.png';
import attackSurfacesImg from '../assets/industries/attack-surfaces.png';
import pharmaLabelImg from '../assets/industries/pharma-label.png';
import pharmaCounterfeitImg from '../assets/industries/pharma-counterfeit.png';
import pharmaIntegrityImg from '../assets/industries/pharma-integrity.png';
import autoBottlenecksImg from '../assets/industries/auto-bottlenecks.png';
import autoTraceabilityImg from '../assets/industries/auto-traceability.png';
import autoPpeImg from '../assets/industries/auto-ppe.png';
import explorePersonImg from '../assets/people/ere.png';
import exploreTeamImg from '../assets/people/ere1.png';
import stackBgImg from '../assets/why us/bg.webp';

const OTHER_INDUSTRIES = [
  { label: 'Manufacturing & MES', to: '/industries/manufacturing' },
  { label: 'Industrial Operations', to: '/industries/industrial-operations' },
  { label: 'Hospitality & Healthcare', to: '/industries/hospitality-healthcare' },
  { label: 'Logistics & Warehousing', to: '/industries/logistics-warehousing' },
  { label: 'Automotive', to: '/industries/automotive' },
  { label: 'Pharmaceuticals', to: '/industries/pharmaceuticals' },
  { label: 'Financial Services', to: '/industries/financial-services' },
];

export const IndustryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const industry = getIndustryBySlug(slug);
  const [mobilePriorityIdx, setMobilePriorityIdx] = useState(0);

  const outcomeCount = industry?.operationalOutcomes.length ?? 0;

  useEffect(() => {
    setMobilePriorityIdx(0);
    if (outcomeCount <= 1 || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mq = window.matchMedia('(max-width: 768px)');
    let timer: number | undefined;

    const start = () => {
      if (timer) window.clearInterval(timer);
      if (!mq.matches) return;
      timer = window.setInterval(() => {
        setMobilePriorityIdx((prev) => (prev + 1) % outcomeCount);
      }, 2000);
    };

    start();
    mq.addEventListener('change', start);
    return () => {
      if (timer) window.clearInterval(timer);
      mq.removeEventListener('change', start);
    };
  }, [slug, outcomeCount]);

  if (!industry) {
    return <NotFoundPage />;
  }

  return (
    <main className="ind-detail-page">
      {/* Hero */}
      <section className="ind-detail-hero" aria-label={industry.sectorTag}>
        <div
          className="ind-detail-hero__bg"
          style={{ backgroundImage: `url(${industry.heroImage})` }}
          aria-hidden="true"
        />
        <div className="ind-detail-hero__overlay" aria-hidden="true" />
        <div className="ind-detail-container">
          <div className="ind-detail-hero__inner">
            <h1 className="ind-detail-hero__title">
              {industry.title}{' '}
              <span className="ind-detail-hero__highlight">{industry.headlineHighlight}</span>
            </h1>
            <p className="ind-detail-hero__subtitle">{industry.subtitle}</p>
            <div className="ind-detail-hero__actions">
              <Link to="/products/aindri#demo" className="ind-detail-btn ind-detail-btn--primary">
                Schedule Industry Demo
              </Link>
              <Link to="/company/contact" className="ind-detail-btn ind-detail-btn--outline">
                Speak With Engineering
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Challenges */}
      <section className="ind-detail-overview">
        <div className="ind-detail-container">
          <div className="ind-detail-overview__grid">
            <div className="ind-detail-overview__left">
              <h2 className="ind-detail-heading">{industry.overviewHeading}</h2>
              <div className="ind-detail-overview__copy">
                {industry.overviewParagraphs.map((para) => (
                  <p key={para} className="ind-detail-paragraph">
                    {para}
                  </p>
                ))}
              </div>

              <div className="ind-detail-priorities">
                <span className="ind-detail-priorities__label">Key Operational Priorities</span>
                <div className="ind-detail-priorities__viewport">
                  <div
                    className="ind-detail-priorities__grid"
                    style={{ '--mobile-priority-idx': mobilePriorityIdx } as React.CSSProperties}
                  >
                    {[...industry.operationalOutcomes, ...industry.operationalOutcomes].map((outcome, idx) => {
                      const isClone = idx >= industry.operationalOutcomes.length;
                      const iconIdx = idx % industry.operationalOutcomes.length;
                      const priorityIcons = [
                        (
                          <svg key="cam" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                            <circle cx="12" cy="13" r="3" />
                          </svg>
                        ),
                        (
                          <svg key="bolt" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                          </svg>
                        ),
                        (
                          <svg key="file" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                            <path d="m9 15 2 2 4-4" />
                          </svg>
                        ),
                        (
                          <svg key="shield" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            <path d="m9 12 2 2 4-4" />
                          </svg>
                        ),
                      ];
                      return (
                        <div
                          key={`${isClone ? 'clone-' : ''}${outcome}`}
                          className={`ind-detail-priority-item${isClone ? ' ind-detail-priority-item--clone' : ''}`}
                          aria-hidden={isClone || undefined}
                        >
                          <span className="ind-detail-priority-item__icon" aria-hidden="true">
                            {priorityIcons[iconIdx % priorityIcons.length]}
                          </span>
                          <p className="ind-detail-priority-item__text">{outcome}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="ind-detail-challenges">
              <span className="ind-detail-challenges__label">Common Operational Friction</span>
              {industry.challenges.map((ch, idx) => {
                const isLogistics = industry.slug === 'logistics-warehousing';
                const isIndustrial = industry.slug === 'industrial-operations';
                const isPharma = industry.slug === 'pharmaceuticals';
                const isAutomotive = industry.slug === 'automotive';
                const hasTransparentIcons = isLogistics || isIndustrial || isPharma || isAutomotive;
                const challengeImages = isLogistics
                  ? [
                      { src: dispatchDiscrepanciesImg, alt: ch.title },
                      { src: safetyHazardsImg, alt: ch.title },
                      { src: stockCountsImg, alt: ch.title },
                    ]
                  : isIndustrial
                    ? [
                        { src: blindSpotsImg, alt: ch.title },
                        { src: fragmentedSystemsImg, alt: ch.title },
                        { src: attackSurfacesImg, alt: ch.title },
                      ]
                    : isPharma
                      ? [
                          { src: pharmaLabelImg, alt: ch.title },
                          { src: pharmaCounterfeitImg, alt: ch.title },
                          { src: pharmaIntegrityImg, alt: ch.title },
                        ]
                      : isAutomotive
                        ? [
                            { src: autoBottlenecksImg, alt: ch.title },
                            { src: autoTraceabilityImg, alt: ch.title },
                            { src: autoPpeImg, alt: ch.title },
                          ]
                        : [
                            { src: cctvImg, alt: ch.title },
                            { src: iotImg, alt: ch.title },
                            { src: secuImg, alt: ch.title },
                          ];
                const media = challengeImages[idx % challengeImages.length];
                return (
                  <article key={ch.title} className="ind-detail-challenge-card">
                    <div
                      className={`ind-detail-challenge-card__icon${hasTransparentIcons ? ' ind-detail-challenge-card__icon--transparent' : ''}`}
                    >
                      <img
                        src={media.src}
                        alt={media.alt}
                        className="ind-detail-challenge-card__img"
                        loading="lazy"
                      />
                    </div>
                    <div className="ind-detail-challenge-card__body">
                      <h4>{ch.title}</h4>
                      <p>{ch.detail}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Solution Stack Mapping */}
      <section className="ind-detail-stack" aria-label="Sentr AI Sector Stack">
        <div
          className="ind-detail-stack__bg"
          style={{ backgroundImage: `url(${stackBgImg})` }}
          aria-hidden="true"
        />
        <div className="ind-detail-stack__overlay" aria-hidden="true" />
        <div className="ind-detail-container">
          <div
            className={`ind-detail-stack__layout${industry.solutionStack.length === 3 ? ' ind-detail-stack__layout--three' : ''}`}
          >
            <div className="ind-detail-stack__header">
              <div>
                <h2 className="ind-detail-heading">How Sentr AI Fits Your Environment</h2>
                <p className="ind-detail-paragraph">
                  Modular capabilities engineered to integrate with existing cameras, line controllers, and enterprise IT systems.
                </p>
              </div>
              <div className="ind-detail-stack__people">
                <div className="ind-detail-stack__circle" aria-hidden="true" />
                <img
                  src={explorePersonImg}
                  alt="Sentr AI engineer gesturing toward platform modules"
                  className="ind-detail-stack__person ind-detail-stack__person--left"
                  loading="lazy"
                />
                <img
                  src={exploreTeamImg}
                  alt="Sentr AI solutions specialist pointing to platform modules"
                  className="ind-detail-stack__person ind-detail-stack__person--right"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="ind-detail-stack__list">
              {industry.solutionStack.map((item) => (
                <article key={item.module} className="ind-detail-stack-row">
                  <div className="ind-detail-stack-row__meta">
                    <span className="ind-detail-stack-row__module">{item.module}</span>
                    <h3>{item.role}</h3>
                  </div>
                  <ul className="ind-detail-stack-row__list">
                    {item.capabilities.map((cap) => (
                      <li key={cap}>{cap}</li>
                    ))}
                  </ul>
                  <Link to={item.linkTo} className="ind-detail-stack-row__link">
                    {item.linkLabel} →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sector Switcher & CTA */}
      <section className="ind-detail-footer-band">
        <div className="ind-detail-container">
          <div className="ind-detail-cta-card">
            <div>
              <h2>{industry.ctaTitle}</h2>
              <p>{industry.ctaDescription}</p>
            </div>
            <div className="ind-detail-cta-card__actions">
              <Link to="/company/contact" className="ind-detail-btn ind-detail-btn--primary">
                Contact Sentr AI
              </Link>
              <Link to="/products/aindri#demo" className="ind-detail-btn ind-detail-btn--dark-outline">
                Request Aindri Demo
              </Link>
            </div>
          </div>

          <nav className="ind-detail-sector-nav" aria-label="Other Industries">
            <span>Explore other sectors:</span>
            <div className="ind-detail-sector-links">
              {OTHER_INDUSTRIES.map((sec) => (
                <Link
                  key={sec.to}
                  to={sec.to}
                  className={sec.to === `/industries/${industry.slug}` ? 'active' : ''}
                >
                  {sec.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </section>

      {industry.slug === 'industrial-operations' && (
        <section className="ind-detail-explore" aria-label="Explore more across Sentr AI">
          <div className="ind-detail-container">
            <header className="ind-detail-explore__header">
              <span className="ind-detail-explore__eyebrow">EXPLORE SENTR AI</span>
              <h2>Discover More Across Our Platform</h2>
            </header>
            <div className="ind-detail-explore__bento">
              {[
                {
                  tag: 'Cloud',
                  title: 'Cloud Solutions',
                  desc: 'Scalable Azure & AWS infrastructure built for enterprise uptime.',
                  cta: 'Explore Cloud Solutions',
                  href: '/cloud-solutions',
                  variant: 'dark',
                  image: explorePersonImg,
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
                  image: exploreTeamImg,
                },
              ].map((item, index) => (
                <Link
                  key={item.title}
                  to={item.href}
                  className={`ind-detail-explore-card ind-detail-explore-card--${item.variant}`}
                  style={{ '--ind-explore-index': index } as React.CSSProperties}
                >
                  <div className="ind-detail-explore-card__top">
                    <span className="ind-detail-explore-card__tag">{item.tag}</span>
                    <span className="ind-detail-explore-card__arrow" aria-hidden="true">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                  <div className="ind-detail-explore-card__copy">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <span className="ind-detail-explore-card__cta">{item.cta} <span aria-hidden="true">→</span></span>
                  {item.image && <img src={item.image} alt="" aria-hidden="true" className="ind-detail-explore-card__person" loading="lazy" />}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
};

export default IndustryDetailPage;
