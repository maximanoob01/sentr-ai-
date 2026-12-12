import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { getResourceBySlug, RESOURCES_DATA } from '../data/resourcesData';
import { NotFoundPage } from './NotFoundPage';
import './ResourceDetailPage.css';

export const ResourceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const resource = getResourceBySlug(slug);

  if (!resource) {
    return <NotFoundPage />;
  }

  const otherResources = RESOURCES_DATA.filter((item) => item.slug !== resource.slug).slice(0, 3);

  return (
    <main className="res-detail-page">
      {/* Hero */}
      <section className="res-detail-hero" aria-label={resource.category}>
        <div
          className="res-detail-hero__bg"
          style={{ backgroundImage: `url(${resource.image})` }}
          aria-hidden="true"
        />
        <div className="res-detail-hero__overlay" aria-hidden="true" />

        <div className="res-detail-container">
          <div className="res-detail-hero__inner">
            <nav className="res-detail-breadcrumb" aria-label="Breadcrumb">
              <Link to="/resources">Resources</Link>
              <span aria-hidden="true">/</span>
              <span>{resource.category}</span>
            </nav>

            <div className="res-detail-meta">
              <span className="res-detail-badge">{resource.category}</span>
              <span>{resource.publishedLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{resource.readTime}</span>
            </div>

            <h1 className="res-detail-hero__title">{resource.title}</h1>
            <p className="res-detail-hero__summary">{resource.summary}</p>

            <div className="res-detail-hero__actions">
              <Link to={resource.relatedRoute.to} className="res-detail-btn res-detail-btn--primary">
                {resource.relatedRoute.label} →
              </Link>
              <Link to="/resources" className="res-detail-btn res-detail-btn--outline">
                All Resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Article & Takeaways */}
      <section className="res-detail-content">
        <div className="res-detail-container">
          <div className="res-detail-grid">
            <article className="res-detail-article">
              <figure className="res-detail-figure">
                <img src={resource.image} alt={resource.imageAlt} />
              </figure>

              {resource.secondaryImage && (
                <figure className="res-detail-figure res-detail-figure--secondary">
                  <img
                    src={resource.secondaryImage}
                    alt={resource.secondaryImageAlt || resource.title}
                    loading="lazy"
                  />
                  {resource.secondaryImageAlt && (
                    <figcaption>{resource.secondaryImageAlt}</figcaption>
                  )}
                </figure>
              )}

              <div className="res-detail-sections">
                {resource.sections.map((section) => (
                  <section key={section.heading} className="res-detail-section">
                    <h2>{section.heading}</h2>
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="res-detail-bullets">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            </article>

            <aside className="res-detail-sidebar">
              <div className="res-detail-card">
                <h3>Key Takeaways</h3>
                <ul className="res-detail-takeaways">
                  {resource.keyTakeaways.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              {/* PROVISIONAL_CONTENT: Downloadable PDF assets are not yet in the repository; datasheet CTA currently routes to /company/contact. */}
              <div className="res-detail-card res-detail-card--datasheet">
                <h3>Request Engineering Datasheet</h3>
                <p>{resource.datasheetNote}</p>
                <div className="res-detail-card__actions">
                  <Link to="/company/contact" className="res-detail-btn res-detail-btn--primary">
                    Request Datasheet via Contact
                  </Link>
                  <Link to={resource.relatedRoute.to} className="res-detail-btn res-detail-btn--ghost">
                    {resource.relatedRoute.label}
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Resources */}
      <section className="res-detail-related" aria-label="More Resources">
        <div className="res-detail-container">
          <div className="res-detail-related__header">
            <h2>Continue Exploring</h2>
            <Link to="/blog" className="res-detail-related__blog-link">
              Visit Sentr AI Blog →
            </Link>
          </div>

          <div className="res-detail-related__grid">
            {otherResources.map((item) => (
              <Link key={item.slug} to={`/resources/${item.slug}`} className="res-detail-related__card">
                <span className="res-detail-related__cat">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <span className="res-detail-related__cta">Read Brief →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ResourceDetailPage;
