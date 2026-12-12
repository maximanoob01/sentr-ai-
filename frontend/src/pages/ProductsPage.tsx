import React from 'react';
import { Link } from 'react-router-dom';
import './ProductsPage.css';

import aindriHeroImg from '../assets/aindri/hero.webp';
import aindriLogoImg from '../assets/aindri/aindri.webp';
import slateImg from '../assets/manfuapp/slate.webp';
import azureImg from '../assets/cloud solutions/azure.webp';
import iotImg from '../assets/solution/iot.webp';
import spaceImg from '../assets/solution/space.webp';

const platformSuite = [
  {
    id: 'aindri-ims',
    badge: 'Flagship Platform',
    title: 'Aindri IMS — Intelligent Monitoring System',
    description:
      'Turn existing CCTV and IP cameras into a real-time operational intelligence system. Aindri detects product-level objects, PPE compliance, irregular handling, and tampering—sending snapshot-backed alerts and triggering process-hold interventions.',
    highlights: [
      'Compatible with existing IP camera & VMS setups',
      'Snapshot-first anomaly evidence without continuous video bloat',
      'Process-hold triggers and CRM/dispatch/MES integrations',
    ],
    image: aindriHeroImg,
    imageAlt: 'Aindri intelligent video monitoring across an industrial plant',
    primaryLink: { label: 'Explore Aindri IMS', to: '/products/aindri' },
    secondaryLink: { label: 'Request Live Demo', to: '/products/aindri#demo' },
  },
  {
    id: 'manufapp-mes',
    badge: 'Manufacturing Execution',
    title: 'Manufapp MES Integration',
    description:
      'Connect factory machines, energy meters, sensors, and inspection checkpoints into one live command center. Digitizes 9 core modules—from inventory and scheduling to quality inspection, tool management, and preventive maintenance.',
    highlights: [
      'Edge-first processing that continues working during WAN outages',
      'Live OEE, machine utilization, and downtime reason capture',
      'Automated ERP synchronization across shifts and plants',
    ],
    image: slateImg,
    imageAlt: 'Manufapp manufacturing execution dashboard',
    primaryLink: { label: 'Explore Manufacturing & MES', to: '/industries/manufacturing' },
    secondaryLink: { label: 'Read MES Guide', to: '/resources/smart-factory-mes-guide' },
  },
  {
    id: 'cloud-managed',
    badge: 'Cloud & Security',
    title: 'Cloud & Managed Infrastructure Platforms',
    description:
      'Architect, migrate, and govern enterprise workloads across Microsoft Azure, Amazon Web Services, and Google Cloud—backed by Zero Trust IAM, EDR/XDR, 24/7 SOC monitoring, and structured backup & disaster recovery.',
    highlights: [
      'Multi-cloud modernization, migration, and Kubernetes orchestration',
      'Workspace security for Microsoft 365 & Google Workspace',
      'Lenovo enterprise hardware & perimeter security supply',
    ],
    image: azureImg,
    imageAlt: 'Enterprise cloud and managed infrastructure architecture',
    primaryLink: { label: 'Explore Cloud Services', to: '/cloud-solutions' },
    secondaryLink: { label: 'Explore Enterprise Hardware', to: '/solutions/hardware' },
  },
];

const architecturePillars = [
  {
    title: 'Edge Computer Vision',
    detail: 'Analyzes live RTSP/IP camera streams locally or in hybrid deployments for low-latency anomaly alerts.',
  },
  {
    title: 'OPC-UA, PLC & IoT Telemetry',
    detail: 'Connects sensors, barcode scanners, and shop-floor controllers into unified batch and asset genealogy.',
  },
  {
    title: 'Zero Trust Security',
    detail: 'Protects OT/IT networks with MFA, PAM, EDR/XDR, NGFW appliances, and 24/7 SOC vigilance.',
  },
  {
    title: 'Multi-Cloud Scale',
    detail: 'Runs resiliently across Azure, AWS, Google Cloud, and on-premises Lenovo server infrastructure.',
  },
];

export const ProductsPage: React.FC = () => {
  return (
    <main className="products-page">
      {/* Hero */}
      <section className="products-hero" aria-label="Sentr AI Products Overview">
        <div
          className="products-hero__bg"
          style={{ backgroundImage: `url(${spaceImg})` }}
          aria-hidden="true"
        />
        <div className="products-hero__overlay" aria-hidden="true" />
        <div className="products-hero__dots" aria-hidden="true" />

        <div className="products-container">
          <div className="products-hero__grid">
            <div className="products-hero__content">
              <div className="products-hero__brand-row">
                <img src={aindriLogoImg} alt="Aindri" className="products-hero__aindri-logo" />
                <span className="products-hero__divider" aria-hidden="true" />
                <span className="products-hero__suite-tag">Platform Suite</span>
              </div>
              <h1 className="products-hero__title">
                Intelligent Software &amp; Infrastructure Built for{' '}
                <span className="products-hero__title-accent">Real-World Operations</span>
              </h1>
              <p className="products-hero__subtitle">
                From flagship AI video intelligence with Aindri to Manufapp MES plant execution and multi-cloud infrastructure, Sentr AI delivers connected systems engineered to run reliably on day one.
              </p>
              <div className="products-hero__actions">
                <Link to="/products/aindri#demo" className="products-btn products-btn--primary">
                  Request Aindri Demo
                </Link>
                <Link to="/products/roadmap" className="products-btn products-btn--outline">
                  View Product Roadmap
                </Link>
              </div>
            </div>

            <div className="products-hero__visual">
              <img
                src={aindriHeroImg}
                alt="Aindri platform monitoring industrial floor"
                className="products-hero__visual-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Flagship & Platform Suite */}
      <section className="products-suite-section" aria-label="Platform Offerings">
        <div className="products-container">
          <div className="products-section-header">
            <h2 className="products-section-title">The Sentr AI Product &amp; Platform Suite</h2>
            <p className="products-section-desc">
              Deploy individual modules where immediate bottlenecks live, or unify vision intelligence, shop-floor MES, and cloud infrastructure under one engineering partner.
            </p>
          </div>

          <div className="products-suite-list">
            {platformSuite.map((item, idx) => (
              <article
                key={item.id}
                className={`products-showcase-row ${idx % 2 === 1 ? 'products-showcase-row--reverse' : ''}`}
              >
                <div className="products-showcase-row__media">
                  <img src={item.image} alt={item.imageAlt} loading="lazy" />
                  <span className="products-showcase-row__badge">{item.badge}</span>
                </div>
                <div className="products-showcase-row__body">
                  <h3 className="products-showcase-row__title">{item.title}</h3>
                  <p className="products-showcase-row__desc">{item.description}</p>
                  <ul className="products-showcase-row__list">
                    {item.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="products-showcase-row__actions">
                    <Link to={item.primaryLink.to} className="products-btn products-btn--primary">
                      {item.primaryLink.label}
                    </Link>
                    <Link to={item.secondaryLink.to} className="products-btn products-btn--ghost">
                      {item.secondaryLink.label}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Integration Band */}
      <section className="products-arch-section" aria-label="Connected Architecture">
        <div className="products-container">
          <div className="products-arch-grid">
            <div className="products-arch-intro">
              <h2 className="products-arch-title">Engineered to Integrate With Your Existing Stack</h2>
              <p className="products-arch-desc">
                You do not have to rip out existing cameras, PLCs, or ERP investments to gain real-time operational visibility. Sentr AI layers modern vision, telemetry, and security directly onto your current footprint.
              </p>
              <div className="products-arch-media">
                <img src={iotImg} alt="Connected industrial IoT and vision architecture" loading="lazy" />
              </div>
            </div>

            <div className="products-arch-pillars">
              {architecturePillars.map((pillar) => (
                <div key={pillar.title} className="products-arch-item">
                  <h3>{pillar.title}</h3>
                  <p>{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Callout */}
      <section className="products-roadmap-callout" aria-label="Product Roadmap Callout">
        <div className="products-container">
          <div className="products-callout-card">
            <div className="products-callout-card__content">
              <h2 className="products-callout-card__title">See Where Sentr AI &amp; Aindri Are Heading Next</h2>
              <p className="products-callout-card__desc">
                Explore our directional engineering roadmap across edge vision models, OPC-UA &amp; Manufapp MES telemetry, automated SOC/EDR workflows, and multi-cloud governance.
              </p>
            </div>
            <div className="products-callout-card__actions">
              <Link to="/products/roadmap" className="products-btn products-btn--primary">
                Explore Product Roadmap →
              </Link>
              <Link to="/company/contact" className="products-btn products-btn--outline-dark">
                Talk to Engineering
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductsPage;
