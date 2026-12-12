import React from 'react';
import { Link } from 'react-router-dom';
import './PartnersPage.css';

import spaceImg from '../assets/solution/space.webp';
import azureLogo from '../assets/cloud solutions/azure-clean.webp';
import m365Logo from '../assets/cloud solutions/365.webp';
import awsLogo from '../assets/cloud solutions/aws.webp';
import gcpLogo from '../assets/alliance logo/googlecloud-horiz.webp';
import oracleLogo from '../assets/alliance logo/oracle.webp';
import lenovoLogo from '../assets/lenvo.webp';
import manufappSlateImg from '../assets/manfuapp/slate.webp';
import siliconLogo from '../assets/alliance logo/silicon.webp';
import magzineImg from '../assets/magzine.webp';
import certificateImg from '../assets/certificate.webp';

import alliance1 from '../assets/alliance logo/1.webp';
import alliance3 from '../assets/alliance logo/3.webp';
import alliance4 from '../assets/alliance logo/4.webp';
import alliance5 from '../assets/alliance logo/5.webp';
import alliance6 from '../assets/alliance logo/6.webp';
import alliance7 from '../assets/alliance logo/7.webp';
import alliance8 from '../assets/alliance logo/8.webp';
import alliance9 from '../assets/alliance logo/9.webp';
import alliance10 from '../assets/alliance logo/10.webp';
import alliance11 from '../assets/alliance logo/11.webp';
import alliance12 from '../assets/alliance logo/12.webp';
import alliance13 from '../assets/alliance logo/13.webp';
import alliance14 from '../assets/alliance logo/14.webp';

interface ConfirmedAlliance {
  id: string;
  name: string;
  category: string;
  logo: string;
  secondaryLogo?: string;
  description: string;
  linkLabel: string;
  linkTo: string;
}

const CONFIRMED_ALLIANCES: ConfirmedAlliance[] = [
  {
    id: 'microsoft',
    name: 'Microsoft Azure & Microsoft 365',
    category: 'Cloud & Digital Workplace',
    logo: azureLogo,
    secondaryLogo: m365Logo,
    description:
      'Cloud workload migration, virtual infrastructure, hybrid identity, and Microsoft 365 workplace modernization for enterprise teams.',
    linkLabel: 'Explore Cloud Solutions →',
    linkTo: '/cloud-solutions',
  },
  {
    id: 'aws',
    name: 'Amazon Web Services (AWS)',
    category: 'Cloud Infrastructure',
    logo: awsLogo,
    description:
      'Scalable compute, managed databases, backup & disaster recovery, and FinOps cost governance across Indian and global regions.',
    linkLabel: 'Explore AWS Capabilities →',
    linkTo: '/cloud-solutions',
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud',
    category: 'Cloud & Analytics',
    logo: gcpLogo,
    description:
      'Modern application hosting, Kubernetes orchestration, data pipelines, and Google Workspace collaboration deployments.',
    linkLabel: 'Explore Enterprise IT →',
    linkTo: '/solutions/enterprise-it',
  },
  {
    id: 'oracle',
    name: 'Oracle',
    category: 'Enterprise Database & Cloud',
    logo: oracleLogo,
    description:
      'Mission-critical enterprise database workloads, ERP readiness, and resilient infrastructure migration support.',
    linkLabel: 'Explore Data & Analytics →',
    linkTo: '/solutions/data-analytics',
  },
  {
    id: 'lenovo',
    name: 'Lenovo',
    category: 'Enterprise Hardware & Edge Compute',
    logo: lenovoLogo,
    description:
      'Commercial laptops, desktop workstations, ThinkSystem rackmount & tower servers, and edge compute nodes deployed and supported by Sentr AI.',
    linkLabel: 'Explore Hardware Solutions →',
    linkTo: '/solutions/hardware',
  },
  {
    id: 'manufapp',
    name: 'Manufapp MES',
    category: 'Smart Factory & Industrial Execution',
    logo: manufappSlateImg,
    description:
      'Shop-floor manufacturing execution integrating 9 core plant modules—inventory, planning, quality inspection, and preventive maintenance—with Aindri.',
    linkLabel: 'Explore Manufacturing & MES →',
    linkTo: '/industries/manufacturing',
  },
];

// PROVISIONAL_CONTENT: Alliance logo files 1.webp and 3.webp through 14.webp currently carry generic labels ("Alliance Partner 1"–"Alliance Partner 14") because original asset filenames lack company names; awaiting official partner company names and descriptions.
const PROVISIONAL_ALLIANCE_LOGOS = [
  { id: 'alliance-1', logo: alliance1, label: 'Alliance Partner 1' },
  { id: 'alliance-3', logo: alliance3, label: 'Alliance Partner 3' },
  { id: 'alliance-4', logo: alliance4, label: 'Alliance Partner 4' },
  { id: 'alliance-5', logo: alliance5, label: 'Alliance Partner 5' },
  { id: 'alliance-6', logo: alliance6, label: 'Alliance Partner 6' },
  { id: 'alliance-7', logo: alliance7, label: 'Alliance Partner 7' },
  { id: 'alliance-8', logo: alliance8, label: 'Alliance Partner 8' },
  { id: 'alliance-9', logo: alliance9, label: 'Alliance Partner 9' },
  { id: 'alliance-10', logo: alliance10, label: 'Alliance Partner 10' },
  { id: 'alliance-11', logo: alliance11, label: 'Alliance Partner 11' },
  { id: 'alliance-12', logo: alliance12, label: 'Alliance Partner 12' },
  { id: 'alliance-13', logo: alliance13, label: 'Alliance Partner 13' },
  { id: 'alliance-14', logo: alliance14, label: 'Alliance Partner 14' },
];

// PROVISIONAL_CONTENT: Partner engagement tracks summarize general collaboration models without formal tier SLAs or commercial rebate structures pending final Partner Program copy.
const PARTNER_TRACKS = [
  {
    title: 'Technology Alliances',
    summary:
      'Cloud hyperscalers, enterprise software vendors, and cybersecurity leaders integrating with Aindri, Manufapp MES, and managed workplace stacks.',
    bullets: [
      'Joint reference architectures for hybrid cloud and industrial AI',
      'Validated security, IAM/EDR, and backup interoperability',
      'Co-engineered customer proof-of-concepts and migrations',
    ],
  },
  {
    title: 'System Integrators & Channel Partners',
    summary:
      'Regional IT solution providers, industrial automation integrators, and managed service partners delivering Sentr AI platforms to enterprise sites.',
    bullets: [
      'Turnkey Aindri IMS and smart factory deployment support',
      'Pre-sales architecture sizing and technical enablement',
      'Coordinated escalation and managed service handoffs',
    ],
  },
  {
    title: 'Industrial Hardware & OEM Partners',
    summary:
      'Server, networking, industrial camera, PLC, and scanner OEMs certified for low-latency vision and factory-floor reliability.',
    bullets: [
      'Lenovo commercial endpoint, server, and edge compute supply',
      'RTSP/IP camera, PoE+ switch, and NGFW compatibility testing',
      'Lifecycle maintenance, staging, and replacement coverage',
    ],
  },
];

export const PartnersPage: React.FC = () => {
  return (
    <main className="partners-page">
      {/* Hero */}
      <section className="partners-hero" aria-label="Sentr AI Partner Network">
        <div
          className="partners-hero__bg"
          style={{ backgroundImage: `url(${spaceImg})` }}
          aria-hidden="true"
        />
        <div className="partners-hero__overlay" aria-hidden="true" />
        <div className="partners-hero__dots" aria-hidden="true" />

        <div className="partners-container">
          <div className="partners-hero__inner">
            <h1 className="partners-hero__title">
              Technology Alliances &amp;{' '}
              <span className="partners-hero__accent">Partner Ecosystem</span>
            </h1>
            <p className="partners-hero__subtitle">
              Sentr AI collaborates with global cloud hyperscalers, enterprise hardware leaders, and industrial software innovators to deliver reliable, end-to-end infrastructure and AI monitoring deployments.
            </p>
            <div className="partners-hero__actions">
              <Link to="/company/contact" className="partners-btn partners-btn--primary">
                Become a Partner →
              </Link>
              <Link to="/solutions" className="partners-btn partners-btn--outline">
                Explore Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmed Strategic Technology Alliances */}
      <section className="partners-alliances" aria-label="Confirmed Technology Alliances">
        <div className="partners-container">
          <div className="partners-section-header">
            <h2 className="partners-section-title">Confirmed Technology Alliances</h2>
            <p className="partners-section-desc">
              Production cloud, hardware, database, and manufacturing platforms integrated across Sentr AI client deployments.
            </p>
          </div>

          <div className="partners-alliances__grid">
            {CONFIRMED_ALLIANCES.map((alliance) => (
              <article key={alliance.id} className="alliance-card">
                <div className="alliance-card__logos">
                  <img
                    src={alliance.logo}
                    alt={alliance.name}
                    className={alliance.id === 'manufapp' ? 'alliance-card__logo--cover' : 'alliance-card__logo'}
                    loading="lazy"
                  />
                  {alliance.secondaryLogo && (
                    <img
                      src={alliance.secondaryLogo}
                      alt="Microsoft 365"
                      className="alliance-card__logo-secondary"
                      loading="lazy"
                    />
                  )}
                </div>
                <span className="alliance-card__category">{alliance.category}</span>
                <h3 className="alliance-card__title">{alliance.name}</h3>
                <p className="alliance-card__desc">{alliance.description}</p>
                <Link to={alliance.linkTo} className="alliance-card__link">
                  {alliance.linkLabel}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem & Alliance Partner Network Grid */}
      {/* PROVISIONAL_CONTENT: Unlabeled logos 1.webp and 3.webp–14.webp awaiting confirmed company names and permissions. */}
      <section className="partners-ecosystem" aria-label="Ecosystem Partners">
        <div className="partners-container">
          <div className="partners-section-header">
            <h2 className="partners-section-title">Ecosystem &amp; Technology Partner Network</h2>
            <p className="partners-section-desc">
              Hardware, networking, security, and software vendors powering our customer deployments across India.
            </p>
          </div>

          <div className="partners-logo-grid">
            {PROVISIONAL_ALLIANCE_LOGOS.map((item) => (
              <div key={item.id} className="partners-logo-tile">
                <img src={item.logo} alt={item.label} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Engagement Tracks */}
      {/* PROVISIONAL_CONTENT: Partner Engagement Tracks describe general collaboration models pending formal tier SLAs. */}
      <section className="partners-tracks" aria-label="Partner Engagement Tracks">
        <div className="partners-container">
          <div className="partners-section-header partners-section-header--light">
            <h2 className="partners-section-title partners-section-title--light">
              Partner Engagement Tracks
            </h2>
            <p className="partners-section-desc partners-section-desc--light">
              Structured collaboration pathways for technology vendors, system integrators, and industrial OEMs.
            </p>
          </div>

          <div className="partners-tracks__grid">
            {PARTNER_TRACKS.map((track) => (
              <article key={track.title} className="partner-track-card">
                <h3>{track.title}</h3>
                <p>{track.summary}</p>
                <ul>
                  {track.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SiliconIndia 2026 Industry Recognition */}
      <section className="partners-recognition" aria-label="SiliconIndia Industry Recognition">
        <div className="partners-container">
          <div className="partners-recognition__box">
            <div className="partners-recognition__copy">
              <div className="partners-recognition__tag">
                <img src={siliconLogo} alt="SiliconIndia" />
                <span>2026 Feature</span>
              </div>
              <h2>Recognized by SiliconIndia Magazine — 2026</h2>
              <p>
                Sentr AI has been shortlisted for SiliconIndia Magazine&apos;s &ldquo;Top Company in Intelligent Monitoring System Solution of the Year 2026&rdquo; special edition, highlighting our partner-backed AI, cloud, and cybersecurity delivery.
              </p>
              <div className="partners-recognition__actions">
                <Link to="/resources/siliconindia-feature-2026" className="partners-btn partners-btn--outline-dark">
                  Read Recognition Brief →
                </Link>
              </div>
            </div>

            <div className="partners-recognition__media">
              <img
                src={magzineImg}
                alt="SiliconIndia Magazine 2026 feature for Sentr AI"
                loading="lazy"
              />
              <img
                src={certificateImg}
                alt="SiliconIndia 2026 recognition certificate"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Become a Partner CTA */}
      <section className="partners-cta" aria-label="Become a Partner">
        <div className="partners-container">
          <div className="partners-cta__banner">
            <div>
              <h2>Build &amp; Deliver With Sentr AI</h2>
              <p>
                Interested in joining our partner network as a cloud, security, OEM hardware, or industrial integration partner? Connect with our alliances desk in Noida.
              </p>
            </div>
            <div className="partners-cta__actions">
              <Link to="/company/contact" className="partners-btn partners-btn--primary">
                Become a Partner →
              </Link>
              <Link to="/resources" className="partners-btn partners-btn--outline">
                Explore Knowledge Hub
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PartnersPage;
