import lenovoImg from '../assets/lenvo.webp';
import ffImg from '../assets/solution/ff.webp';
import ggImg from '../assets/solution/gg.webp';
import hhImg from '../assets/solution/hh.webp';
import enterprise1Img from '../assets/solution/enterprise/1.webp';
import enterprise2Img from '../assets/solution/enterprise/2.webp';
import enterprise3Img from '../assets/solution/enterprise/3.webp';
import enterprise4Img from '../assets/solution/enterprise/4.webp';
import card1Img from '../assets/solution/card1.webp';
import iotImg from '../assets/solution/iot.webp';
import serverImg from '../assets/cloud solutions/server.webp';

export interface SolutionCapabilityGroup {
  title: string;
  summary: string;
  items: string[];
  image: string;
  imageAlt: string;
}

export interface SolutionDetailEntry {
  slug: string;
  category: string;
  title: string;
  headlineHighlight: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  partnerLogo?: string;
  partnerLogoAlt?: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  keyHighlights: string[];
  capabilityGroups: SolutionCapabilityGroup[];
  deliverySteps: { step: string; title: string; detail: string }[];
  relatedLinks: { label: string; to: string; description: string }[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
}

// PROVISIONAL_CONTENT: Solution detail breakdowns synthesize existing Sentr AI copy without binding SLA tiers or OEM SKU tables; confirm exact SKU/SLA copy before final release.
const HARDWARE_SOLUTION: SolutionDetailEntry = {
  slug: 'hardware',
  category: 'Enterprise Hardware & Edge Infrastructure',
  title: 'Enterprise Hardware Solutions Powered by',
  headlineHighlight: 'Lenovo & Turnkey Supply',
  subtitle:
    'Deploy commercial laptops, desktop workstations, ThinkSystem servers, perimeter security appliances, and AI-ready industrial vision cameras—supplied, configured, and supported by Sentr AI.',
  heroImage: enterprise2Img,
  heroAlt: 'Enterprise hardware systems and endpoint computing infrastructure',
  partnerLogo: lenovoImg,
  partnerLogoAlt: 'Lenovo',
  overviewTitle: 'End-to-End Hardware Sourcing for Factory Floors & Corporate Teams',
  overviewParagraphs: [
    'Sentr AI deals directly in turnkey enterprise hardware infrastructure—bridging corporate IT workspaces and continuous industrial environments. Whether outfitting hybrid employees with commercial laptops or provisioning edge compute nodes for Aindri computer vision workloads, we handle specification, procurement, staging, and lifecycle support.',
    'For organizations balancing capex efficiency with reliability, Sentr AI supplies both brand-new factory units and certified refurbished commercial systems backed by structured warranty and replacement support.',
  ],
  keyHighlights: [
    'Brand-new and certified refurbished enterprise endpoints',
    'Lenovo commercial laptops, desktops, and rackmount/tower servers',
    'Next-generation firewalls, managed L2/L3 PoE+ switches, and routers',
    'Industrial CCTV cameras and 1D/2D barcode & DPM scanners',
  ],
  capabilityGroups: [
    {
      title: 'Endpoint Computing & Servers',
      summary:
        'Standardized corporate workstations, field laptops, and rackmount or tower servers sized for local plant apps, virtualization, and edge AI inference.',
      items: [
        'Commercial notebooks and mobile workstations',
        'Desktop PCs for engineering, finance, and operations',
        'Enterprise rackmount & tower servers',
        'New & certified refurbished dual sourcing options',
      ],
      image: ffImg,
      imageAlt: 'Endpoint laptops, desktops, and enterprise servers',
    },
    {
      title: 'Network & Perimeter Security Gear',
      summary:
        'Resilient switching, routing, and next-generation firewall hardware engineered to keep plant OT and corporate IT segmented and responsive.',
      items: [
        'Next-Generation Firewalls (NGFW & UTM)',
        'Managed L2/L3 PoE+ Gigabit & 10G switches',
        'Core edge and branch enterprise routers',
        'Industrial DIN-rail and rackmount networking hardware',
      ],
      image: ggImg,
      imageAlt: 'Network firewalls, managed switches, and enterprise routers',
    },
    {
      title: 'Vision Cameras & Industrial Scanners',
      summary:
        'Optical capture hardware vetted for Aindri video intelligence, Manufapp quality gates, and automated warehouse traceability.',
      items: [
        'Commercial and industrial IP CCTV cameras',
        '1D/2D industrial barcode and DPM scanners',
        'High-speed machine vision inspection cameras',
        'Pre-staged NVR, PoE, and edge gateway kits',
      ],
      image: hhImg,
      imageAlt: 'Industrial CCTV cameras and machine vision scanners',
    },
  ],
  deliverySteps: [
    {
      step: '01',
      title: 'Workload & Site Sizing',
      detail: 'Map user profiles, camera counts, PoE budgets, and rack capacity to exact hardware specifications.',
    },
    {
      step: '02',
      title: 'Procurement & Pre-Staging',
      detail: 'Source new or certified refurbished units, apply OS images, security baselines, and asset tags before dispatch.',
    },
    {
      step: '03',
      title: 'Rollout & Integration',
      detail: 'Install endpoints, switches, firewalls, and vision cameras with minimal disruption to active shifts.',
    },
    {
      step: '04',
      title: 'Lifecycle & Maintenance',
      detail: 'Ongoing warranty coordination, sparing, refurbishment, and authorized end-of-life disposition.',
    },
  ],
  relatedLinks: [
    {
      label: 'Enterprise IT Services',
      to: '/solutions/enterprise-it',
      description: 'Digital workplace, endpoint management, and IT asset lifecycle services.',
    },
    {
      label: 'Aindri Intelligent Monitoring',
      to: '/products/aindri',
      description: 'See how Sentr AI turns existing or newly deployed CCTV into live intelligence.',
    },
    {
      label: 'Technology Partners',
      to: '/company/partners',
      description: 'Explore Sentr AI hardware, cloud, and industrial alliance partners.',
    },
  ],
  ctaTitle: 'Need Hardware Sizing or a Lenovo Quote?',
  ctaDescription:
    'Share your seat count, server requirements, or plant camera footprint and our engineering team will prepare a tailored bill of materials.',
  ctaButtonText: 'Request Hardware Consultation',
};

const SOLUTIONS_MAP: Record<string, SolutionDetailEntry> = {
  hardware: HARDWARE_SOLUTION,
  'lenovo-hardware': {
    ...HARDWARE_SOLUTION,
    slug: 'lenovo-hardware',
  },
  'managed-services': {
    slug: 'managed-services',
    category: 'Infrastructure & Operations',
    title: '24/7 Managed Services &',
    headlineHighlight: 'Infrastructure Operations',
    subtitle:
      'Reduce unplanned downtime and operational overhead with continuous monitoring, patch governance, cloud administration, and responsive multi-tier engineering support.',
    heroImage: serverImg,
    heroAlt: 'Enterprise server racks and managed infrastructure operations',
    overviewTitle: 'Proactive Reliability Across Cloud, Network, and Endpoint Estates',
    overviewParagraphs: [
      'Growing organizations frequently juggle fragmented IT vendors across endpoints, networking, cloud subscriptions, and security tools. Sentr AI consolidates day-to-day infrastructure operations under a single engineering team that knows your architecture end to end.',
      'From proactive system health checks and automated patching to 24/7 Security Operations Center (SOC) telemetry and backup verification, our managed services keep critical workloads steady while freeing internal IT leaders for strategic work.',
    ],
    keyHighlights: [
      'Continuous monitoring across servers, endpoints, and cloud workloads',
      'Structured incident triage, escalation, and root-cause remediation',
      'Automated backup, disaster recovery testing, and patch compliance',
      'Unified visibility across on-premises, hybrid, and multi-cloud estates',
    ],
    capabilityGroups: [
      {
        title: 'Infrastructure & Server Administration',
        summary:
          'Maintain uptime across virtualized hosts, cloud VMs, storage arrays, and identity directories with continuous telemetry.',
        items: [
          'Server health, capacity, and performance monitoring',
          'OS patching, firmware updates, and change control',
          'Active Directory / Entra ID and IAM policy upkeep',
          'Scheduled backup verification and DR drills',
        ],
        image: enterprise3Img,
        imageAlt: 'Managed cloud and datacenter server operations',
      },
      {
        title: 'Security Operations & Endpoint Defense',
        summary:
          'Combine Endpoint Detection & Response (EDR), firewall management, and vulnerability tracking to shrink exposure windows.',
        items: [
          '24/7 SOC alert triage and containment workflows',
          'Endpoint Detection & Response (EDR) policy enforcement',
          'Firewall rule hygiene and VPN/Zero Trust access governance',
          'Periodic vulnerability assessments and remediation tracking',
        ],
        image: ggImg,
        imageAlt: 'Managed network security and perimeter defense',
      },
      {
        title: 'IT Asset & Service Desk Support',
        summary:
          'Keep employees productive across offices and manufacturing sites with rapid troubleshooting and tracked hardware lifecycle support.',
        items: [
          'L1/L2/L3 engineering escalation and ticket resolution',
          'Onboarding and offboarding device provisioning',
          'Asset inventory tracking and warranty management',
          'Monthly operational health and SLA reviews',
        ],
        image: enterprise4Img,
        imageAlt: 'IT asset lifecycle and service operations',
      },
    ],
    deliverySteps: [
      {
        step: '01',
        title: 'Environment Audit',
        detail: 'Baseline servers, networks, cloud accounts, endpoints, and backup gaps.',
      },
      {
        step: '02',
        title: 'Telemetry Onboarding',
        detail: 'Deploy monitoring agents, alert thresholds, and documented runbooks.',
      },
      {
        step: '03',
        title: 'Continuous Operations',
        detail: 'Execute daily patching, threat monitoring, and incident response.',
      },
      {
        step: '04',
        title: 'Quarterly Optimization',
        detail: 'Review capacity trends, cloud spend, and reliability improvements.',
      },
    ],
    relatedLinks: [
      {
        label: 'Cloud Solutions',
        to: '/cloud-solutions',
        description: 'Managed AWS, Microsoft Azure, and Google Cloud architecture.',
      },
      {
        label: 'Cybersecurity Solutions',
        to: '/solutions/cybersecurity',
        description: 'SOC monitoring, IAM/PAM, VAPT, and workspace protection.',
      },
      {
        label: 'Enterprise IT Services',
        to: '/solutions/enterprise-it',
        description: 'Full-stack enterprise workplace and infrastructure modernization.',
      },
    ],
    ctaTitle: 'Simplify Day-to-Day IT Operations',
    ctaDescription:
      'Talk with Sentr AI about consolidating infrastructure monitoring, security operations, and user support under one accountable team.',
    ctaButtonText: 'Discuss Managed Services',
  },
  'digital-workplace': {
    slug: 'digital-workplace',
    category: 'Workplace & Productivity',
    title: 'Digital Workplace &',
    headlineHighlight: 'Modern Collaboration',
    subtitle:
      'Empower distributed and hybrid teams with Microsoft 365, Google Workspace, unified communications, endpoint mobility, and automated identity security.',
    heroImage: enterprise1Img,
    heroAlt: 'Modern digital workplace laptops and team collaboration',
    overviewTitle: 'Connected, Secure Productivity for Every Employee',
    overviewParagraphs: [
      'A modern workplace requires more than email licenses. Teams need seamless collaboration across Microsoft Teams, Google Workspace, cloud storage, and mobile endpoints—without exposing company data to phishing, shadow IT, or unmanaged devices.',
      'Sentr AI designs, migrates, and administers workplace platforms end to end, pairing productivity suites with Zero Trust identity controls, Data Loss Prevention (DLP), and complete device lifecycle management.',
    ],
    keyHighlights: [
      'Microsoft 365 & Google Workspace deployment and tenant migration',
      'Single Sign-On (SSO), Multi-Factor Authentication (MFA), and conditional access',
      'Email security, anti-phishing, and Data Loss Prevention (DLP)',
      'Zero-touch endpoint provisioning and lifecycle support',
    ],
    capabilityGroups: [
      {
        title: 'Collaboration & Messaging Suites',
        summary:
          'Deploy, migrate, and govern enterprise email, shared drives, and video collaboration with minimal disruption to staff.',
        items: [
          'Microsoft 365 & Google Workspace licensing and architecture',
          'Mailbox, SharePoint, and cloud drive migrations',
          'Unified communications across Teams, Meet, and Zoom',
          'Retention, archiving, and eDiscovery policy configuration',
        ],
        image: enterprise1Img,
        imageAlt: 'Enterprise digital collaboration suite',
      },
      {
        title: 'Endpoint Mobility & Lifecycle',
        summary:
          'Equip hybrid staff with ready-to-work devices governed by mobile device management and automated security policies.',
        items: [
          'Commercial laptop and desktop provisioning',
          'Mobile Device Management (MDM) & endpoint compliance',
          'Automated software deployment and OS patching',
          'Refurbishment, reallocation, and secure retirement',
        ],
        image: enterprise2Img,
        imageAlt: 'Workplace devices and endpoint mobility management',
      },
    ],
    deliverySteps: [
      {
        step: '01',
        title: 'Tenant & Identity Assessment',
        detail: 'Review domain health, mail routing, licensing efficiency, and access controls.',
      },
      {
        step: '02',
        title: 'Secure Architecture Setup',
        detail: 'Configure SPF/DKIM/DMARC, MFA, conditional access, and DLP policies.',
      },
      {
        step: '03',
        title: 'Phased Migration & Rollout',
        detail: 'Transition users, mailboxes, and endpoints cleanly with zero data loss.',
      },
      {
        step: '04',
        title: 'Adoption & Ongoing Support',
        detail: 'Deliver user onboarding and continuous workplace administration.',
      },
    ],
    relatedLinks: [
      {
        label: 'Enterprise IT Services',
        to: '/solutions/enterprise-it',
        description: 'Explore Sentr AI’s broader enterprise IT and asset lifecycle offerings.',
      },
      {
        label: 'Workspace Security',
        to: '/solutions/cybersecurity',
        description: 'Protect employees from phishing, BEC, and credential compromise.',
      },
      {
        label: 'Why Business Email Matters',
        to: '/blog/why-business-email-is-essential',
        description: 'Read our insight on secure enterprise email and collaboration.',
      },
    ],
    ctaTitle: 'Modernize Your Digital Workplace',
    ctaDescription:
      'Whether migrating to Microsoft 365 or hardening your current collaboration stack, our engineers can guide every step.',
    ctaButtonText: 'Schedule Workplace Review',
  },
  'data-analytics': {
    slug: 'data-analytics',
    category: 'Data & Operational Intelligence',
    title: 'Operational Data Analytics &',
    headlineHighlight: 'Predictive Intelligence',
    subtitle:
      'Unify CCTV vision events, PLC/SCADA sensor telemetry, MES production logs, and enterprise data into real-time dashboards that drive faster decisions.',
    heroImage: card1Img,
    heroAlt: 'Operational data analytics and predictive intelligence models',
    overviewTitle: 'Turn Fragmented Plant & Enterprise Telemetry Into Actionable Decisions',
    overviewParagraphs: [
      'Most operations already generate high volumes of data—across CCTV feeds, PLCs, barcode scanners, ERP tables, and cloud logs—yet supervisors still piece together shift reports manually. Sentr AI bridges operational technology (OT) and enterprise data systems so leaders see bottlenecks as they happen.',
      'By combining Aindri computer vision events, Industrial IoT telemetry, and Manufapp MES integration, organizations move from reactive post-shift reporting to real-time anomaly detection and predictive maintenance.',
    ],
    keyHighlights: [
      'Real-time OEE, downtime, and production line visibility',
      'Computer vision event correlation with MES & ERP records',
      'Predictive maintenance signals and defect trend analysis',
      'Role-based executive, plant manager, and line-supervisor views',
    ],
    capabilityGroups: [
      {
        title: 'Shop-Floor & Vision Telemetry',
        summary:
          'Capture structured events from Aindri vision models alongside machine states, energy meters, and inline scanners.',
        items: [
          'Micro-stoppage and cycle-time variance tracking',
          'Defect classification trends by line, shift, and SKU',
          'Safety & PPE compliance incident heatmaps',
          'Snapshot-backed audit trails for quality investigations',
        ],
        image: iotImg,
        imageAlt: 'Industrial telemetry and connected factory analytics',
      },
      {
        title: 'Enterprise Data Integration & Forecasting',
        summary:
          'Connect operational metrics to inventory, dispatch, and cloud warehouses for accurate planning and forecasting.',
        items: [
          'MES, IMS, and ERP bidirectional data pipelines',
          'Inventory velocity and dispatch accuracy dashboards',
          'Predictive maintenance and equipment wear indicators',
          'Cloud-native data warehousing on Azure, AWS, or GCP',
        ],
        image: card1Img,
        imageAlt: 'Machine learning analytics and forecasting dashboard',
      },
    ],
    deliverySteps: [
      {
        step: '01',
        title: 'Signal & Schema Discovery',
        detail: 'Identify key KPIs, PLC/OPC tags, camera zones, and ERP/MES data sources.',
      },
      {
        step: '02',
        title: 'Pipeline & Edge Aggregation',
        detail: 'Ingest and normalize structured telemetry with edge buffering for offline resilience.',
      },
      {
        step: '03',
        title: 'Dashboard & Alert Design',
        detail: 'Publish clear operational boards and exception alerts for supervisors and leadership.',
      },
      {
        step: '04',
        title: 'Predictive Model Tuning',
        detail: 'Refine anomaly thresholds and forecasting models using live historical outcomes.',
      },
    ],
    relatedLinks: [
      {
        label: 'AI Solutions',
        to: '/solutions/ai',
        description: 'Custom computer vision, ML models, and workflow automation.',
      },
      {
        label: 'Manufacturing & Manufapp MES',
        to: '/industries/manufacturing',
        description: 'See how real-time machine and shop-floor data powers manufacturing.',
      },
      {
        label: 'IoT & Industrial Tech',
        to: '/solutions/iot',
        description: 'Connect sensors, barcodes, and vision inspection into one backbone.',
      },
    ],
    ctaTitle: 'Put Your Operational Data to Work',
    ctaDescription:
      'Connect with Sentr AI to design unified analytics dashboards and predictive workflows tailored to your plant or enterprise.',
    ctaButtonText: 'Explore Analytics With Us',
  },
};

export function getSolutionBySlug(slug: string | undefined): SolutionDetailEntry | undefined {
  if (!slug) return undefined;
  return SOLUTIONS_MAP[slug.toLowerCase()];
}

export const ALL_SOLUTION_DETAIL_SLUGS = Object.keys(SOLUTIONS_MAP);
