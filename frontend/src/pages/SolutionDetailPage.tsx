import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { getSolutionBySlug } from '../data/solutionsData';
import { NotFoundPage } from './NotFoundPage';
import './SolutionDetailPage.css';

export const SolutionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return <NotFoundPage />;
  }

  return (
    <main className="sol-detail-page">
      {/* Hero */}
      <section className="sol-detail-hero" aria-label={solution.category}>
        <div
          className="sol-detail-hero__bg"
          style={{ backgroundImage: `url(${solution.heroImage})` }}
          aria-hidden="true"
        />
        <div className="sol-detail-hero__overlay" aria-hidden="true" />
        <div className="sol-detail-container">
          <div className="sol-detail-hero__inner">
            <nav className="sol-detail-breadcrumb" aria-label="Breadcrumb">
              <Link to="/solutions">Solutions</Link>
              <span aria-hidden="true">/</span>
              <span>{solution.category}</span>
            </nav>

            <h1 className="sol-detail-hero__title">
              {solution.title}{' '}
              {solution.partnerLogo ? (
                <span className="sol-detail-hero__partner-inline">
                  <img src={solution.partnerLogo} alt={solution.partnerLogoAlt || ''} />
                  <span className="sol-detail-hero__highlight">{solution.headlineHighlight}</span>
                </span>
              ) : (
                <span className="sol-detail-hero__highlight">{solution.headlineHighlight}</span>
              )}
            </h1>

            <p className="sol-detail-hero__subtitle">{solution.subtitle}</p>

            <div className="sol-detail-hero__actions">
              <Link to="/company/contact" className="sol-detail-btn sol-detail-btn--primary">
                {solution.ctaButtonText}
              </Link>
              <Link to="/solutions" className="sol-detail-btn sol-detail-btn--outline">
                All Sentr AI Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Key Highlights */}
      <section className="sol-detail-overview">
        <div className="sol-detail-container">
          <div className="sol-detail-overview__grid">
            <div>
              <h2 className="sol-detail-overview__title">{solution.overviewTitle}</h2>
              {solution.overviewParagraphs.map((paragraph) => (
                <p key={paragraph} className="sol-detail-overview__text">
                  {paragraph}
                </p>
              ))}
            </div>
            <aside className="sol-detail-highlights-box">
              <h3>Core Capabilities Included</h3>
              <ul>
                {solution.keyHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Capability Groups */}
      <section className="sol-detail-groups" aria-label="Solution Modules">
        <div className="sol-detail-container">
          <h2 className="sol-detail-section-heading">Architecture &amp; Delivery Scope</h2>
          <div className="sol-detail-groups__list">
            {solution.capabilityGroups.map((group, idx) => (
              <article
                key={group.title}
                className={`sol-detail-group-row ${idx % 2 === 1 ? 'sol-detail-group-row--reverse' : ''}`}
              >
                <div className="sol-detail-group-row__media">
                  <img src={group.image} alt={group.imageAlt} loading="lazy" />
                </div>
                <div className="sol-detail-group-row__body">
                  <h3>{group.title}</h3>
                  <p>{group.summary}</p>
                  <ul>
                    {group.items.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section className="sol-detail-steps" aria-label="Engagement Workflow">
        <div className="sol-detail-container">
          <h2 className="sol-detail-section-heading sol-detail-section-heading--light">
            How Sentr AI Delivers
          </h2>
          <div className="sol-detail-steps__grid">
            {solution.deliverySteps.map((step) => (
              <div key={step.step} className="sol-detail-step-card">
                <span className="sol-detail-step-card__num">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Offerings & CTA */}
      <section className="sol-detail-related">
        <div className="sol-detail-container">
          <h2 className="sol-detail-section-heading">Related Sentr AI Capabilities</h2>
          <div className="sol-detail-related__grid">
            {solution.relatedLinks.map((rel) => (
              <Link key={rel.to} to={rel.to} className="sol-detail-related__link">
                <h3>{rel.label}</h3>
                <p>{rel.description}</p>
                <span>Explore →</span>
              </Link>
            ))}
          </div>

          <div className="sol-detail-cta-banner">
            <div>
              <h2>{solution.ctaTitle}</h2>
              <p>{solution.ctaDescription}</p>
            </div>
            <Link to="/company/contact" className="sol-detail-btn sol-detail-btn--primary">
              {solution.ctaButtonText}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SolutionDetailPage;
