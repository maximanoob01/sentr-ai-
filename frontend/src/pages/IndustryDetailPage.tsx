import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { getIndustryBySlug } from '../data/industriesData';
import { NotFoundPage } from './NotFoundPage';
import './IndustryDetailPage.css';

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
            <span className="ind-detail-tag">{industry.sectorTag}</span>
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
            <div>
              <h2 className="ind-detail-heading">{industry.overviewHeading}</h2>
              {industry.overviewParagraphs.map((para) => (
                <p key={para} className="ind-detail-paragraph">
                  {para}
                </p>
              ))}
              <div className="ind-detail-outcomes">
                <h3>Key Operational Priorities</h3>
                <ul>
                  {industry.operationalOutcomes.map((outcome) => (
                    <li key={outcome}>{outcome}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="ind-detail-challenges">
              <h3>Common Operational Friction</h3>
              {industry.challenges.map((ch) => (
                <div key={ch.title} className="ind-detail-challenge-item">
                  <h4>{ch.title}</h4>
                  <p>{ch.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solution Stack Mapping */}
      <section className="ind-detail-stack" aria-label="Sentr AI Sector Stack">
        <div className="ind-detail-container">
          <div className="ind-detail-stack__header">
            <div>
              <h2 className="ind-detail-heading">How Sentr AI Fits Your Environment</h2>
              <p className="ind-detail-paragraph">
                Modular capabilities engineered to integrate with existing cameras, line controllers, and enterprise IT systems.
              </p>
            </div>
            <img
              src={industry.featureImage}
              alt={industry.featureImageAlt}
              className="ind-detail-stack__thumb"
              loading="lazy"
            />
          </div>

          <div className="ind-detail-stack__list">
            {industry.solutionStack.map((item) => (
              <article key={item.module} className="ind-detail-stack-row">
                <div className="ind-detail-stack-row__meta">
                  <span className="ind-detail-stack-row__module">{item.module}</span>
                  <h3>{item.role}</h3>
                  <Link to={item.linkTo} className="ind-detail-stack-row__link">
                    {item.linkLabel} →
                  </Link>
                </div>
                <ul className="ind-detail-stack-row__list">
                  {item.capabilities.map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                </ul>
              </article>
            ))}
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
    </main>
  );
};

export default IndustryDetailPage;
