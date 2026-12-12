import aindriHeroImg from '../assets/aindri/hero.webp';
import slateImg from '../assets/manfuapp/slate.webp';
import azureImg from '../assets/cloud solutions/azure.webp';
import secuImg from '../assets/solution/secu.webp';
import magzineImg from '../assets/magzine.webp';
import certificateImg from '../assets/certificate.webp';

export interface ResourceSection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface ResourceItem {
  slug: string;
  category: 'Platform Brief' | 'Manufacturing Guide' | 'Cloud Playbook' | 'Security Brief' | 'Press & Recognition';
  title: string;
  summary: string;
  readTime: string;
  publishedLabel: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  keyTakeaways: string[];
  sections: ResourceSection[];
  relatedRoute: { label: string; to: string };
  // PROVISIONAL_CONTENT: Downloadable PDF assets are not yet in the repository; datasheet CTA currently routes to /company/contact.
  datasheetNote: string;
}

export const RESOURCES_DATA: ResourceItem[] = [
  {
    slug: 'aindri-platform-overview',
    category: 'Platform Brief',
    title: 'Aindri Platform Overview: Turning Existing CCTV Into Operational Intelligence',
    summary:
      'How Aindri connects to compatible IP cameras and VMS deployments to detect anomalies, monitor PPE and product handling, and trigger snapshot-backed alerts without full camera replacement.',
    readTime: '5 min read',
    publishedLabel: 'Technical Brief',
    image: aindriHeroImg,
    imageAlt: 'Aindri AI computer vision platform monitoring facility operations',
    keyTakeaways: [
      'Works with existing CCTV / IP camera infrastructure and RTSP streams',
      'Detects people, product-level objects (cases, bottles, pouches), handling activity, and tampering',
      'Retains snapshot evidence associated with flagged anomalies rather than bulk video bloat',
      'Supports process-hold intervention workflows and CRM/ERP/MES integration',
    ],
    sections: [
      {
        heading: 'Why Passive CCTV Falls Short in Modern Operations',
        body: [
          'Most factories and warehouses already operate extensive camera networks, yet footage is typically reviewed only hours or days after an incident, discrepancy, or safety breach has occurred.',
          'Aindri converts those passive video streams into an active operational layer—interpreting real-time interactions between people, machinery, and goods so supervisors act before minor deviations escalate.',
        ],
      },
      {
        heading: 'Five-Stage Operational Pipeline',
        body: [
          'Aindri is architected to deploy alongside existing infrastructure in five focused stages:',
        ],
        bullets: [
          'Connect: Ingest feeds from compatible IP cameras and VMS without replacing hardware.',
          'Understand: Computer vision models identify relevant people, objects, and zone boundaries.',
          'Detect: Flag deviations from expected patterns, irregular handling, PPE gaps, or tampering.',
          'Alert: Deliver real-time notifications paired with concise snapshot evidence.',
          'Act: Trigger operator review or automated process-hold workflows for high-severity events.',
        ],
      },
      {
        heading: 'Privacy-Conscious Evidence & System Integration',
        body: [
          'Rather than duplicating massive continuous video archives, Aindri emphasizes retaining actionable event snapshots and metadata tied to flagged anomalies. Its APIs integrate with enterprise CRM, dispatch, and MES systems during implementation.',
        ],
      },
    ],
    relatedRoute: { label: 'Explore Aindri IMS', to: '/products/aindri' },
    datasheetNote:
      'Need the formal Aindri architecture datasheet or camera compatibility checklist? Request a copy directly from our solutions team.',
  },
  {
    slug: 'smart-factory-mes-guide',
    category: 'Manufacturing Guide',
    title: 'Smart Factory & Manufapp MES Implementation Guide',
    summary:
      'A practical guide to connecting shop-floor PLCs, energy meters, quality gates, and ERP systems into a unified real-time manufacturing view.',
    readTime: '6 min read',
    publishedLabel: 'Implementation Guide',
    image: slateImg,
    imageAlt: 'Manufapp MES real-time manufacturing execution dashboard',
    keyTakeaways: [
      'Connect machines, sensors, energy meters, and cameras without disrupting active lines',
      'Local edge buffering keeps production capture running even if internet connectivity drops',
      'Digitize incoming, in-process, and final quality inspections across 9 core factory modules',
      'Sync live production and inventory metrics automatically with ERP systems',
    ],
    sections: [
      {
        heading: 'Bridging Shop-Floor Reality and Enterprise Planning',
        body: [
          'When production counts, downtime reasons, and quality checks live on paper clipboards or isolated spreadsheets, plant managers make tomorrow’s decisions with yesterday’s numbers.',
          'Through Sentr AI’s Manufapp MES integration, machine telemetry, operator inputs, and visual inspection checkpoints flow continuously into one live command view.',
        ],
      },
      {
        heading: 'Core Modules for End-to-End Factory Control',
        body: [
          'Plants typically phase in capabilities across nine integrated modules based on immediate bottlenecks:',
        ],
        bullets: [
          'Inventory & Warehouse Management: Live stock levels to eliminate shortages and overstock.',
          'Production, Planning & Order Management: Real-time output, downtime tracking, and live work-order scheduling.',
          'Quality Inspection & Tool Management: Digitized checks and preventive tool-life tracking.',
          'Purchase, Maintenance & Subcontracting: Automated vendor workflows, breakdown prevention, and outsourced job visibility.',
        ],
      },
      {
        heading: 'Resilient Edge-First Deployment',
        body: [
          'Real-time data processing happens right at the plant edge so capture continues uninterrupted even during WAN outages, syncing cleanly with central dashboards and ERPs once connectivity resumes.',
        ],
      },
    ],
    relatedRoute: { label: 'Explore Manufacturing Solutions', to: '/industries/manufacturing' },
    datasheetNote:
      'Request our Manufapp MES deployment checklist and PLC/OPC readiness questionnaire via our engineering team.',
  },
  {
    slug: 'cloud-migration-checklist',
    category: 'Cloud Playbook',
    title: 'Enterprise Cloud Migration & Multi-Cloud Governance Checklist',
    summary:
      'How to assess workloads, choose between Azure, AWS, and Google Cloud, structure backup & DR, and control ongoing cloud spend without downtime.',
    readTime: '5 min read',
    publishedLabel: 'Architecture Playbook',
    image: azureImg,
    imageAlt: 'Enterprise cloud migration across Microsoft Azure, AWS, and Google Cloud',
    keyTakeaways: [
      'Inventory ERP, Tally, SAP, database, and file workloads before selecting target cloud sizing',
      'Align Indian data-center residency (Mumbai, Hyderabad, Delhi NCR) and uptime targets early',
      'Bake in IAM/MFA, encryption, and automated Backup + DR before cutover',
      'Establish ongoing FinOps cost governance and container/VM right-sizing post-migration',
    ],
    sections: [
      {
        heading: 'Phase 1: Workload Discovery & Readiness',
        body: [
          'Successful migrations start with clear application dependency mapping—separating lift-and-shift candidates (such as legacy Windows/Linux servers or Tally/ERP hosts) from workloads suited for managed databases or containers.',
        ],
        bullets: [
          'Document active user counts, peak concurrency, and storage growth rates.',
          'Identify latency-sensitive plant or branch integrations requiring regional proximity.',
          'Verify OS versions, licensing portability, and third-party vendor support.',
        ],
      },
      {
        heading: 'Phase 2: Security, Backup & Cutover Execution',
        body: [
          'Every target cloud landing zone should enforce Zero Trust identity (MFA, role-based access), encrypted storage, and tested disaster recovery before production traffic shifts.',
          'Use Sentr AI’s structured 4-step Cloud Requirement assessment to compare Microsoft Azure, AWS, Google Cloud, or hybrid topologies.',
        ],
      },
    ],
    relatedRoute: { label: 'Explore Cloud Solutions', to: '/cloud-solutions' },
    datasheetNote:
      'Want an editable cloud migration readiness worksheet or custom architecture review? Reach out through our Cloud Solutions desk.',
  },
  {
    slug: 'edr-xdr-security-guide',
    category: 'Security Brief',
    title: 'EDR, XDR & Zero Trust: Modernizing Enterprise Threat Defense',
    summary:
      'Why traditional antivirus leaves blind spots across endpoints, email, and cloud workloads—and how EDR, XDR, IAM, and 24/7 SOC close the gap.',
    readTime: '6 min read',
    publishedLabel: 'Security Guide',
    image: secuImg,
    imageAlt: 'Enterprise cybersecurity operations center and Zero Trust architecture',
    keyTakeaways: [
      'EDR monitors laptops, desktops, and servers continuously for anomalous process behavior',
      'XDR correlates telemetry across endpoints, email, networks, and cloud apps in one view',
      'Pair EDR/XDR with MFA, Privileged Access Management (PAM), and Data Loss Prevention (DLP)',
      'Validate defenses proactively through VAPT and adversarial Red Teaming',
    ],
    sections: [
      {
        heading: 'Moving Beyond Signature-Based Antivirus',
        body: [
          'Modern phishing, credential harvesting, and ransomware campaigns bypass static signature scanners by abusing legitimate system utilities and stolen logins.',
          'Endpoint Detection and Response (EDR) watches live behavioral signals—file modifications, privilege changes, and lateral movement—so infected hosts can be isolated before encryption spreads.',
        ],
      },
      {
        heading: 'Cross-Layer Correlation With XDR & SOC',
        body: [
          'Extended Detection and Response (XDR) connects clues across email gateways, cloud tenants, firewalls, and endpoints. When paired with Sentr AI’s 24/7 SOC monitoring, VAPT, and Zero Trust IAM policies, security teams stop multi-stage attacks in real time.',
        ],
      },
    ],
    relatedRoute: { label: 'Explore Cybersecurity Solutions', to: '/solutions/cybersecurity' },
    datasheetNote:
      'Request a cybersecurity posture assessment or VAPT scoping brief from our security team.',
  },
  {
    slug: 'siliconindia-feature-2026',
    category: 'Press & Recognition',
    title: 'Sentr AI Shortlisted by SiliconIndia Magazine — Top Intelligent Monitoring Solution 2026',
    summary:
      'Sentr AI has been shortlisted for SiliconIndia Magazine’s "Top Company in Intelligent Monitoring System Solution of the Year 2026" special edition, recognizing our work across AI vision, cybersecurity, cloud, and enterprise IT.',
    readTime: '3 min read',
    publishedLabel: '2026 Recognition',
    image: magzineImg,
    imageAlt: 'SiliconIndia Magazine 2026 feature showcasing Sentr AI',
    secondaryImage: certificateImg,
    secondaryImageAlt: 'SiliconIndia recognition certificate for Sentr AI',
    keyTakeaways: [
      'Shortlisted for Top Company in Intelligent Monitoring System Solution of the Year 2026',
      'Highlights Aindri intelligent monitoring alongside cybersecurity, cloud, and managed IT services',
      'Reflects practical industrial and enterprise deployments engineered from our Noida headquarters',
    ],
    sections: [
      {
        heading: 'Industry Recognition for Practical AI & Enterprise Infrastructure',
        body: [
          'Sentr AI Technologies Pvt. Ltd. has been shortlisted for SiliconIndia Magazine’s "Top Company in Intelligent Monitoring System Solution of the Year 2026" special edition.',
          'The editorial spotlight recognizes Sentr AI’s integrated approach—combining flagship AI computer vision platform Aindri with industrial IoT, enterprise cybersecurity, cloud architecture, and managed IT operations.',
        ],
      },
      {
        heading: 'From Factory Floors to Secure Digital Workplaces',
        body: [
          'Built around practical operational outcomes rather than isolated demos, Sentr AI helps industrial and enterprise organizations modernize existing camera, factory, and cloud infrastructure with clear accountability.',
        ],
      },
    ],
    relatedRoute: { label: 'About Sentr AI', to: '/company/about' },
    datasheetNote:
      'For media inquiries, partner briefings, or editorial documentation, contact the Sentr AI team.',
  },
];

export function getResourceBySlug(slug: string | undefined): ResourceItem | undefined {
  if (!slug) return undefined;
  return RESOURCES_DATA.find((item) => item.slug.toLowerCase() === slug.toLowerCase());
}
