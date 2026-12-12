import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { RESOURCES_DATA, type ResourceItem } from '../data/resourcesData';
import spaceImg from '../assets/solution/space.webp';
import magzineImg from '../assets/magzine.webp';
import certificateImg from '../assets/certificate.webp';
import siliconImg from '../assets/alliance logo/silicon.webp';
import './ResourcesPage.css';

type ResourceCategoryFilter = 'All' | ResourceItem['category'];

const CATEGORY_FILTERS: ResourceCategoryFilter[] = [
  'All',
  'Platform Brief',
  'Manufacturing Guide',
  'Cloud Playbook',
  'Security Brief',
  'Press & Recognition',
];

export const ResourcesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategoryFilter>('All');

  const filteredResources = useMemo(() => {
    if (selectedCategory === 'All') return RESOURCES_DATA;
    return RESOURCES_DATA.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <main className="resources-page">
      {/* Hero */}
      <section className="resources-hero" aria-label="Sentr AI Knowledge Hub">
        <div
          className="resources-hero__bg"
          style={{ backgroundImage: `url(${spaceImg})` }}
          aria-hidden="true"
        />
        <div className="resources-hero__overlay" aria-hidden="true" />
        <div className="resources-hero__dots" aria-hidden="true" />

        <div className="resources-container">
          <div className="resources-hero__inner">
            <h1 className="resources-hero__title">
              Knowledge Hub, Architecture Briefs &amp;{' '}
              <span className="resources-hero__accent">Technical Guides</span>
            </h1>
            <p className="resources-hero__subtitle">
              Practical implementation guides, platform overviews, cloud migration playbooks, and security briefings engineered by Sentr AI for industrial and enterprise teams.
            </p>
            <div className="resources-hero__actions">
              <a href="#resource-library" className="resources-btn resources-btn--primary">
                Browse Technical Briefs
              </a>
              <Link to="/blog" className="resources-btn resources-btn--outline">
                Read Engineering Blog →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Resource Library */}
      <section id="resource-library" className="resources-library" aria-label="Technical Briefs and Guides">
        <div className="resources-container">
          <div className="resources-toolbar">
            <div>
              <h2 className="resources-section-title">Technical Briefs &amp; Guides</h2>
              <p className="resources-section-desc">
                Select a topic area to explore platform architecture, MES integration, multi-cloud governance, and threat defense.
              </p>
            </div>

            <div className="resources-filter-tabs" role="tablist" aria-label="Filter resources by category">
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  className={`resources-tab ${selectedCategory === cat ? 'resources-tab--active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="resources-grid">
            {filteredResources.map((item) => (
              <article key={item.slug} className="resource-card">
                <Link to={`/resources/${item.slug}`} className="resource-card__media">
                  <img src={item.image} alt={item.imageAlt} loading="lazy" />
                  <span className="resource-card__category">{item.category}</span>
                </Link>
                <div className="resource-card__body">
                  <div className="resource-card__meta">
                    <span>{item.publishedLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.readTime}</span>
                  </div>
                  <h3 className="resource-card__title">
                    <Link to={`/resources/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="resource-card__summary">{item.summary}</p>
                  <ul className="resource-card__takeaways">
                    {item.keyTakeaways.slice(0, 2).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="resource-card__footer">
                    <Link to={`/resources/${item.slug}`} className="resource-card__link">
                      Read Brief →
                    </Link>
                    <Link to={item.relatedRoute.to} className="resource-card__related">
                      {item.relatedRoute.label}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SiliconIndia 2026 Recognition Showcase */}
      <section className="resources-recognition" aria-label="SiliconIndia 2026 Recognition">
        <div className="resources-container">
          <div className="resources-recognition__grid">
            <div className="resources-recognition__content">
              <div className="resources-recognition__badge">
                <img src={siliconImg} alt="SiliconIndia" />
                <span>2026 Editorial Shortlist</span>
              </div>
              <h2 className="resources-recognition__title">
                Shortlisted for Top Company in Intelligent Monitoring System Solution 2026
              </h2>
              <p className="resources-recognition__desc">
                SiliconIndia Magazine spotlighted Sentr AI Technologies Pvt. Ltd. for bringing together AI computer vision through Aindri, industrial IoT telemetry, Zero Trust cybersecurity, and cloud operations in production enterprise environments.
              </p>
              <div className="resources-recognition__actions">
                <Link
                  to="/resources/siliconindia-feature-2026"
                  className="resources-btn resources-btn--primary"
                >
                  Read Recognition Brief →
                </Link>
                <Link to="/company/partners" className="resources-btn resources-btn--outline">
                  Explore Partner Network
                </Link>
              </div>
            </div>

            <div className="resources-recognition__gallery">
              <figure className="resources-recognition__frame">
                <img
                  src={magzineImg}
                  alt="SiliconIndia Magazine 2026 feature highlighting Sentr AI"
                  loading="lazy"
                />
                <figcaption>SiliconIndia 2026 Special Edition Feature</figcaption>
              </figure>
              <figure className="resources-recognition__frame">
                <img
                  src={certificateImg}
                  alt="SiliconIndia 2026 recognition certificate awarded to Sentr AI"
                  loading="lazy"
                />
                <figcaption>Official Recognition Certificate</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Blog & Consultation Band */}
      <section className="resources-blog-cta" aria-label="Blog and Engineering Consultation">
        <div className="resources-container">
          <div className="resources-blog-banner">
            <div className="resources-blog-banner__copy">
              <h2>Looking for Ongoing Engineering Articles &amp; Product News?</h2>
              <p>
                Visit the Sentr AI Blog for perspectives on industrial AI vision, multi-cloud governance, endpoint defense, and digital workplace architecture—or talk directly with our engineers for tailored datasheets.
              </p>
            </div>
            <div className="resources-blog-banner__actions">
              <Link to="/blog" className="resources-btn resources-btn--primary">
                Explore Sentr AI Blog →
              </Link>
              <Link to="/company/contact" className="resources-btn resources-btn--outline-dark">
                Request Architecture Datasheet
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ResourcesPage;
