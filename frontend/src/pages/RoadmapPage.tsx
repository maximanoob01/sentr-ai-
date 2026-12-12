import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './RoadmapPage.css';
import spaceImg from '../assets/solution/space.webp';

type RoadmapPhaseFilter = 'ALL' | 'LIVE' | 'NEAR_TERM' | 'HORIZON';

interface RoadmapMilestone {
  id: string;
  phase: 'LIVE' | 'NEAR_TERM' | 'HORIZON';
  phaseLabel: string;
  etaBadge: string;
  stream: string;
  title: string;
  summary: string;
  deliverables: string[];
  linkTo: string;
  linkLabel: string;
}

// PROVISIONAL_CONTENT: Target quarters and directional milestone ETAs are provisional engineering direction placeholders pending final product leadership sign-off.
const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'aindri-edge-vision',
    phase: 'LIVE',
    phaseLabel: 'Available Now',
    etaBadge: 'Production',
    stream: 'Aindri IMS',
    title: 'Real-Time Camera Anomaly & Product Handling Detection',
    summary:
      'Production computer vision pipelines running on compatible IP cameras and VMS feeds to flag PPE gaps, unexpected movement, tampering, and product-level handling events.',
    deliverables: [
      'Snapshot-indexed incident alerting without bulk continuous storage',
      'Process-hold workflow hooks for high-severity events',
      'Deployment support for factories, warehouses, and retail hubs',
    ],
    linkTo: '/products/aindri',
    linkLabel: 'Explore Aindri IMS',
  },
  {
    id: 'manufapp-opc-sync',
    phase: 'LIVE',
    phaseLabel: 'Available Now',
    etaBadge: 'Production',
    stream: 'Industrial IoT & MES',
    title: 'OPC-UA / PLC Telemetry & Manufapp MES Synchronization',
    summary:
      'Connects shop-floor machines, energy meters, and inline quality gates with offline-resilient edge buffering and automated ERP synchronization.',
    deliverables: [
      '9 core manufacturing execution modules from inventory to maintenance',
      '1D/2D barcode and DPM track-and-trace genealogy',
      'Live shift-floor visibility on plant TVs, tablets, and web dashboards',
    ],
    linkTo: '/industries/manufacturing',
    linkLabel: 'Explore Manufacturing & MES',
  },
  {
    id: 'aindri-multi-site-federation',
    phase: 'NEAR_TERM',
    phaseLabel: 'Near-Term Focus',
    etaBadge: 'Target: Q3–Q4 2026 (Provisional)',
    stream: 'Aindri IMS',
    title: 'Multi-Site Command Federation & Custom Object Training Workflows',
    summary:
      'Unified multi-plant incident console allowing regional operations leaders to compare anomaly trends across sites and onboard custom product SKUs faster.',
    deliverables: [
      'Cross-facility alert aggregation and shift comparison views',
      'Streamlined labeling & model validation pipeline for customer-specific packaging',
      'Expanded REST & webhook connectors for dispatch and WMS tools',
    ],
    linkTo: '/products/aindri#demo',
    linkLabel: 'Discuss Pilot Requirements',
  },
  {
    id: 'soc-xdr-ot-telemetry',
    phase: 'NEAR_TERM',
    phaseLabel: 'Near-Term Focus',
    etaBadge: 'Target: Q4 2026 (Provisional)',
    stream: 'Cybersecurity & Cloud',
    title: 'Unified OT/IT Security Posture & Automated Cloud FinOps Checks',
    summary:
      'Correlates endpoint EDR/XDR events, identity alerts, and plant gateway health alongside Azure/AWS cost and compliance posture scoring.',
    deliverables: [
      'Automated IAM/PAM privilege drift notifications',
      'Cross-cloud backup verification and DR readiness scorecards',
      'Unified security & cloud health reporting for enterprise IT teams',
    ],
    linkTo: '/solutions/cybersecurity',
    linkLabel: 'Explore Security Operations',
  },
  {
    id: 'predictive-maintenance-copilot',
    phase: 'HORIZON',
    phaseLabel: 'Longer-Term Direction',
    etaBadge: 'Horizon: 2027 (Provisional)',
    stream: 'Predictive AI & Analytics',
    title: 'Cross-Modal Vision + Sensor Predictive Maintenance Models',
    summary:
      'Correlating visual wear cues from Aindri cameras with PLC vibration, temperature, and energy telemetry to forecast line stoppages before breakdowns occur.',
    deliverables: [
      'Combined camera + sensor anomaly scoring per production line',
      'Automated maintenance ticket generation inside Manufapp MES',
      'Natural-language operational briefing summaries for plant heads',
    ],
    linkTo: '/solutions/data-analytics',
    linkLabel: 'Explore Data & Analytics',
  },
];

export const RoadmapPage: React.FC = () => {
  const [phaseFilter, setPhaseFilter] = useState<RoadmapPhaseFilter>('ALL');

  const visibleMilestones =
    phaseFilter === 'ALL'
      ? ROADMAP_MILESTONES
      : ROADMAP_MILESTONES.filter((m) => m.phase === phaseFilter);

  return (
    <main className="roadmap-page">
      {/* Hero */}
      <section className="roadmap-hero" aria-label="Sentr AI Product Roadmap">
        <div
          className="roadmap-hero__bg"
          style={{ backgroundImage: `url(${spaceImg})` }}
          aria-hidden="true"
        />
        <div className="roadmap-hero__overlay" aria-hidden="true" />
        <div className="roadmap-container">
          <div className="roadmap-hero__content">
            <span className="roadmap-status-pill">Directional Engineering Roadmap</span>
            <h1 className="roadmap-hero__title">
              Where Sentr AI &amp; Aindri Are Heading Next
            </h1>
            <p className="roadmap-hero__subtitle">
              A transparent look at capabilities shipping today alongside our directional engineering priorities across edge computer vision, Manufapp MES telemetry, OT/IT security, and multi-cloud governance.
            </p>
            <p className="roadmap-hero__notice">
              Note: Future target quarters and upcoming features represent directional engineering plans rather than binding delivery commitments, and evolve with customer pilot feedback.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Timeline */}
      <section className="roadmap-timeline-section" aria-label="Roadmap Milestones">
        <div className="roadmap-container">
          <div className="roadmap-toolbar">
            <div className="roadmap-filters" role="group" aria-label="Filter roadmap by phase">
              {(
                [
                  { key: 'ALL', label: 'All Phases' },
                  { key: 'LIVE', label: 'Available Now' },
                  { key: 'NEAR_TERM', label: 'Near-Term Focus' },
                  { key: 'HORIZON', label: '2027 Horizon' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`roadmap-filter-btn ${phaseFilter === tab.key ? 'roadmap-filter-btn--active' : ''}`}
                  onClick={() => setPhaseFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <Link to="/company/contact" className="roadmap-feedback-link">
              Share a feature or integration request →
            </Link>
          </div>

          <div className="roadmap-list">
            {visibleMilestones.map((item) => (
              <article key={item.id} className={`roadmap-item roadmap-item--${item.phase.toLowerCase()}`}>
                <div className="roadmap-item__aside">
                  <span className="roadmap-item__phase">{item.phaseLabel}</span>
                  <span className="roadmap-item__eta">{item.etaBadge}</span>
                  <span className="roadmap-item__stream">{item.stream}</span>
                </div>
                <div className="roadmap-item__main">
                  <h2 className="roadmap-item__title">{item.title}</h2>
                  <p className="roadmap-item__summary">{item.summary}</p>
                  <ul className="roadmap-item__deliverables">
                    {item.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  <Link to={item.linkTo} className="roadmap-item__link">
                    {item.linkLabel} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="roadmap-cta-section">
        <div className="roadmap-container">
          <div className="roadmap-cta-box">
            <div>
              <h2>Building Around a Specific Camera, PLC, or Cloud Workflow?</h2>
              <p>
                Our solutions engineering team works directly with industrial and enterprise pilots to prioritize integrations and custom vision models.
              </p>
            </div>
            <div className="roadmap-cta-actions">
              <Link to="/products/aindri#demo" className="roadmap-btn roadmap-btn--primary">
                Book Engineering Walkthrough
              </Link>
              <Link to="/products" className="roadmap-btn roadmap-btn--secondary">
                Back to Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default RoadmapPage;
