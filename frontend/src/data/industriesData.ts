import aindriHeroImg from '../assets/aindri/hero.webp';
import warehouseImg from '../assets/aindri/warehouse.webp';
import iotImg from '../assets/solution/iot.webp';
import secuImg from '../assets/solution/secu.webp';
import cctvImg from '../assets/aindri/cctv.webp';
import slateImg from '../assets/manfuapp/slate.webp';
import serverImg from '../assets/cloud solutions/server.webp';

export interface IndustryDetailEntry {
  slug: string;
  sectorTag: string;
  title: string;
  headlineHighlight: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  challenges: { title: string; detail: string }[];
  solutionStack: {
    module: string;
    role: string;
    capabilities: string[];
    linkTo: string;
    linkLabel: string;
  }[];
  operationalOutcomes: string[];
  featureImage: string;
  featureImageAlt: string;
  ctaTitle: string;
  ctaDescription: string;
}

// PROVISIONAL_CONTENT: Vertical operational profiles synthesize verified Sentr AI capabilities (Aindri, IoT, Manufapp, Cybersecurity, Cloud) without customer-specific KPI claims; replace with approved client benchmarks when available.
const INDUSTRIES_MAP: Record<string, IndustryDetailEntry> = {
  'industrial-operations': {
    slug: 'industrial-operations',
    sectorTag: 'Plant-Wide Operations',
    title: 'Industrial Operations &',
    headlineHighlight: 'OT/IT Intelligence',
    subtitle:
      'Unify CCTV computer vision, PLC & OPC-UA telemetry, industrial cybersecurity, and Manufapp MES execution across multi-site plants and continuous operations.',
    heroImage: aindriHeroImg,
    heroAlt: 'Connected industrial plant operations monitored by Aindri and IoT sensors',
    overviewHeading: 'One Operational Picture Across Every Line, Bay, and Shift',
    overviewParagraphs: [
      'Industrial facilities generate continuous signals from cameras, PLCs, energy meters, and shop-floor operators—yet visibility often breaks down between isolated OT networks and enterprise IT systems. Sentr AI bridges that gap without ripping out your existing cameras or machinery.',
      'By pairing Aindri intelligent video monitoring with IoT track-and-trace, Manufapp MES workflows, and Zero Trust OT/IT network security, plant leaders gain live situational awareness and faster exception response.',
    ],
    challenges: [
      {
        title: 'Blind Spots Between Shifts & Zones',
        detail: 'Manual supervision and after-the-fact CCTV reviews miss micro-stoppages, unauthorized zone entry, and handling deviations while they happen.',
      },
      {
        title: 'Fragmented OT & IT Systems',
        detail: 'Disconnected machine logs, quality sheets, and ERP records delay root-cause analysis and create reporting lag.',
      },
      {
        title: 'Expanding Plant Attack Surfaces',
        detail: 'Connecting shop-floor controllers and edge gateways to cloud dashboards requires strict segmentation, identity controls, and endpoint defense.',
      },
    ],
    solutionStack: [
      {
        module: 'Aindri IMS',
        role: 'Real-Time Video Intelligence',
        capabilities: [
          'Analyzes existing IP/CCTV streams for safety, PPE, and anomaly events',
          'Detects unexpected product movement, tampering, and restricted-zone access',
          'Delivers snapshot-backed alerts and process-hold triggers',
        ],
        linkTo: '/products/aindri',
        linkLabel: 'Explore Aindri IMS',
      },
      {
        module: 'Industrial IoT & Manufapp MES',
        role: 'Machine & Line Synchronization',
        capabilities: [
          'OPC-UA, PLC, and SCADA sensor telemetry capture',
          'Live production output, downtime reason tracking, and quality gates',
          'Edge buffering for uninterrupted capture during network drops',
        ],
        linkTo: '/industries/manufacturing',
        linkLabel: 'Explore Manufacturing & MES',
      },
      {
        module: 'OT/IT Cybersecurity & Cloud',
        role: 'Resilient Infrastructure',
        capabilities: [
          'Next-generation firewalls and segmented plant switching',
          'IAM/MFA, Endpoint Detection & Response (EDR), and 24/7 SOC monitoring',
          'Hybrid cloud backup and disaster recovery across Azure and AWS',
        ],
        linkTo: '/solutions/cybersecurity',
        linkLabel: 'Explore Cybersecurity',
      },
    ],
    operationalOutcomes: [
      'Use existing camera and machine investments with minimal disruption',
      'Accelerate supervisor response to line stoppages and safety events',
      'Replace end-of-shift spreadsheets with unified, audit-ready operational logs',
      'Protect connected industrial infrastructure with Zero Trust access controls',
    ],
    featureImage: iotImg,
    featureImageAlt: 'Industrial IoT sensors and production monitoring systems',
    ctaTitle: 'Bring Plant-Wide Visibility to Your Operations',
    ctaDescription:
      'Schedule a walkthrough with Sentr AI engineers to map your cameras, lines, and OT/IT infrastructure.',
  },
  'logistics-warehousing': {
    slug: 'logistics-warehousing',
    sectorTag: 'Supply Chain & Distribution',
    title: 'Logistics &',
    headlineHighlight: 'Warehousing Intelligence',
    subtitle:
      'Eliminate dispatch errors, monitor loading docks and staging lanes in real time, and track every carton and pallet with AI vision and barcode automation.',
    heroImage: warehouseImg,
    heroAlt: 'Modern warehouse operations with automated scanning and camera intelligence',
    overviewHeading: 'Accurate Inventory Flow From Receiving Dock to Outbound Dispatch',
    overviewParagraphs: [
      'High-throughput warehouses and distribution hubs depend on speed and accuracy across receiving, put-away, picking, and dock loading. When items are misrouted or tampered with in transit, manual footage scrubbing wastes hours.',
      'Sentr AI combines Aindri’s computer vision activity verification with industrial 1D/2D scanning and real-time WMS/ERP synchronization so teams verify every shipment and spot anomalies immediately.',
    ],
    challenges: [
      {
        title: 'Dispatch Discrepancies & Claims',
        detail: 'Unverified pallet counts and manual handoffs lead to short shipments, costly claims, and slow dispute resolution.',
      },
      {
        title: 'High-Traffic Safety Hazards',
        detail: 'Forklift aisles, loading bays, and staging zones require continuous monitoring for pedestrian proximity and blocked exits.',
      },
      {
        title: 'Disconnected Stock Counts',
        detail: 'Delayed barcode reconciliations create blind spots between physical rack inventory and ERP availability.',
      },
    ],
    solutionStack: [
      {
        module: 'Aindri Vision Verification',
        role: 'Dock & Handling Monitoring',
        capabilities: [
          'Tracks case, bottle, carton, and pallet handling across packing and loading bays',
          'Flags irregular movement, missing handling steps, or potential tampering',
          'Retains timestamped snapshot evidence tied to dispatch events',
        ],
        linkTo: '/products/aindri',
        linkLabel: 'See Aindri in Warehouses',
      },
      {
        module: 'IoT Scanning & WMS Sync',
        role: 'Real-Time Stock Accuracy',
        capabilities: [
          'Industrial 1D/2D barcode scanning at inbound, bin transfer, and outbound gates',
          'Live bin-location and stock visibility across multiple hubs',
          'Direct integration with ERP and dispatch platforms',
        ],
        linkTo: '/solutions/iot',
        linkLabel: 'Explore IoT & Warehouse Tech',
      },
    ],
    operationalOutcomes: [
      'Faster dispute resolution using snapshot-indexed loading evidence',
      'Higher dispatch accuracy across multi-SKU outbound orders',
      'Live visibility into staging congestion and dock utilization',
      'Turnkey industrial scanner, Wi-Fi, and CCTV hardware provisioning',
    ],
    featureImage: cctvImg,
    featureImageAlt: 'Warehouse CCTV monitoring and automated tracking',
    ctaTitle: 'Upgrade Your Warehouse Visibility',
    ctaDescription:
      'Talk with Sentr AI about connecting existing warehouse cameras and barcode workflows into one real-time dashboard.',
  },
  automotive: {
    slug: 'automotive',
    sectorTag: 'Automotive & Discrete Assembly',
    title: 'Automotive &',
    headlineHighlight: 'Precision Component Plants',
    subtitle:
      'Support zero-defect assembly, supplier part traceability, tool lifecycle control, and shop-floor safety across Tier-1 and OEM automotive operations.',
    heroImage: slateImg,
    heroAlt: 'Precision automotive manufacturing execution and assembly monitoring',
    overviewHeading: 'Built for High-Speed Assembly Lines & Strict Traceability',
    overviewParagraphs: [
      'Automotive and precision component manufacturers operate under tight takt times and stringent OEM quality audits. A single missed inspection step or untracked sub-assembly can trigger expensive containment campaigns.',
      'Sentr AI brings together automated optical quality checks, Manufapp MES production & tool tracking, and Aindri shop-floor safety monitoring to keep lines moving smoothly.',
    ],
    challenges: [
      {
        title: 'Micro-Stoppages & Line Bottlenecks',
        detail: 'Short unlogged interruptions across assembly stations quietly erode OEE when supervisors rely on manual shift sheets.',
      },
      {
        title: 'Component & Batch Traceability',
        detail: 'OEM audits demand serialized genealogy linking raw lots, tooling usage, and inspection records.',
      },
      {
        title: 'Shop-Floor PPE & Zone Compliance',
        detail: 'Heavy stamping, welding, and material-handling zones require constant adherence to safety protocols.',
      },
    ],
    solutionStack: [
      {
        module: 'Manufapp MES & Tool Lifecycle',
        role: 'Production & Quality Control',
        capabilities: [
          'Real-time machine utilization, OEE, and downtime capture',
          'Digital incoming, in-process, and final quality inspection checklists',
          'Tool wear tracking and preventive maintenance scheduling',
        ],
        linkTo: '/industries/manufacturing',
        linkLabel: 'Explore Manufapp MES',
      },
      {
        module: 'Machine Vision & Aindri Safety',
        role: 'Automated Inspection & PPE Monitoring',
        capabilities: [
          'Inline visual defect detection and DPM/barcode verification',
          'PPE compliance and restricted-area intrusion alerts via existing CCTV',
          'ERP integration for automated production and dispatch sync',
        ],
        linkTo: '/solutions/ai',
        linkLabel: 'Explore AI Vision',
      },
    ],
    operationalOutcomes: [
      'Earlier detection of recurring station stoppages and quality drift',
      'Audit-ready part genealogy and digitized quality logs',
      'Proactive safety alerts across active assembly and material-handling bays',
      'Resilient Lenovo edge servers and industrial networking hardware support',
    ],
    featureImage: iotImg,
    featureImageAlt: 'Automotive shop-floor automation and inspection line',
    ctaTitle: 'Accelerate Smart Automotive Operations',
    ctaDescription:
      'Connect with our industrial engineering team to evaluate Aindri vision and Manufapp MES on your assembly lines.',
  },
  pharmaceuticals: {
    slug: 'pharmaceuticals',
    sectorTag: 'Life Sciences & Regulated Plants',
    title: 'Pharmaceuticals &',
    headlineHighlight: 'Serialized Compliance',
    subtitle:
      'Protect product integrity with batch-level track and trace, anti-counterfeiting verification, automated label inspection, and secure audit-ready infrastructure.',
    heroImage: iotImg,
    heroAlt: 'Pharmaceutical packaging inspection and serialized track-and-trace line',
    overviewHeading: 'Traceability, Label Accuracy, and Tamper Detection From Line to Distribution',
    overviewParagraphs: [
      'Pharmaceutical and healthcare manufacturers operate in tightly regulated environments where packaging errors, unreadable batch codes, or counterfeiting pose severe compliance and patient-safety risks.',
      'Sentr AI pairs machine vision label and print inspection with unit-to-pallet serialization, anti-counterfeiting verification, and compliant cloud/IT security controls.',
    ],
    challenges: [
      {
        title: 'Packaging & Label Print Errors',
        detail: 'Smudged batch codes, mismatched cartons, or missing seals must be caught at line speed before batches are released.',
      },
      {
        title: 'Counterfeit & Diversion Risks',
        detail: 'Supply chains require verifiable unit/case serialization to isolate genuine batches and contain any recall scope rapidly.',
      },
      {
        title: 'Strict Data Integrity & Audit Trails',
        detail: 'Regulated records demand tamper-evident logging, controlled access (IAM/MFA), and resilient backup.',
      },
    ],
    solutionStack: [
      {
        module: 'Track, Trace & Anti-Counterfeiting',
        role: 'Serialization & Recall Readiness',
        capabilities: [
          'Unique verifiable coding across unit, box, and pallet hierarchies',
          'Instant batch genealogy to narrow recall scope to exact affected lots',
          'Partner and buyer authenticity verification workflows',
        ],
        linkTo: '/solutions/iot',
        linkLabel: 'Explore Serialization & IoT',
      },
      {
        module: 'Aindri & Machine Vision',
        role: 'Packaging & Tamper Vigilance',
        capabilities: [
          'Automated inspection of batch prints, labels, bottles, and pouches',
          'Line-side anomaly and unauthorized handling detection',
          'Snapshot evidence retention linked to production batches',
        ],
        linkTo: '/products/aindri',
        linkLabel: 'Explore Aindri Vision',
      },
      {
        module: 'Compliant Cloud & Security',
        role: 'Data Governance & Access Control',
        capabilities: [
          'Role-based access, PAM, MFA, and encrypted cloud backups',
          'DLP and workspace protection across quality and R&D teams',
        ],
        linkTo: '/solutions/cybersecurity',
        linkLabel: 'Explore Security Controls',
      },
    ],
    operationalOutcomes: [
      'Fewer label and packaging defects reaching downstream distribution',
      'Minutes-fast batch traceback for quality investigations and audits',
      'Stronger brand protection against counterfeit infiltration',
      'Hardened identity and data security across regulated workloads',
    ],
    featureImage: cctvImg,
    featureImageAlt: 'High-accuracy optical inspection and packaging monitoring',
    ctaTitle: 'Strengthen Serialization & Quality Compliance',
    ctaDescription:
      'Discuss your packaging lines, serialization requirements, and IT compliance posture with Sentr AI.',
  },
  'financial-services': {
    slug: 'financial-services',
    sectorTag: 'Regulated Enterprise IT & Security',
    title: 'Financial Services &',
    headlineHighlight: 'Zero Trust Security',
    subtitle:
      'Safeguard sensitive customer records, harden privileged identities, secure hybrid cloud workloads, and maintain 24/7 SOC vigilance against evolving threats.',
    heroImage: secuImg,
    heroAlt: 'Financial services cybersecurity operations and Zero Trust protection',
    overviewHeading: 'Proactive Cyber Resilience for High-Trust Financial Organizations',
    overviewParagraphs: [
      'Financial institutions, NBFCs, fintechs, and advisory firms face relentless targeting via phishing, credential stuffing, business email compromise, and cloud misconfigurations. Legacy perimeter defenses alone cannot protect distributed workforces and API-driven applications.',
      'Sentr AI delivers layered Zero Trust security—combining Identity & Access Management (IAM/PAM), Endpoint Detection & Response (EDR/XDR), Data Loss Prevention (DLP), VAPT/Red Teaming, and 24/7 SOC monitoring alongside resilient cloud infrastructure.',
    ],
    challenges: [
      {
        title: 'Credential Compromise & Phishing',
        detail: 'Excessive user privileges and targeted impersonation attacks expose treasury, customer, and compliance systems.',
      },
      {
        title: 'Sensitive Data Leakage',
        detail: 'Unmonitored SaaS sharing, email attachments, and remote endpoints create regulatory and reputational exposure.',
      },
      {
        title: 'Continuous Audit & Uptime Demands',
        detail: 'Financial teams require high-availability cloud architecture, verified disaster recovery, and documented security testing.',
      },
    ],
    solutionStack: [
      {
        module: 'Zero Trust IAM & Workspace Security',
        role: 'Identity & Data Protection',
        capabilities: [
          'Multi-Factor Authentication (MFA), Single Sign-On (SSO), and Privileged Access Management (PAM)',
          'Just-in-Time privileged elevation and service account hardening',
          'Data Loss Prevention (DLP) and anti-phishing across Microsoft 365 & Google Workspace',
        ],
        linkTo: '/solutions/cybersecurity',
        linkLabel: 'Explore Cybersecurity',
      },
      {
        module: 'VAPT, Red Teaming & 24/7 SOC',
        role: 'Continuous Threat Defense',
        capabilities: [
          'Vulnerability Assessment & Penetration Testing (VAPT) across apps and networks',
          'Adversarial Red Teaming exercises to validate detection readiness',
          '24/7 Security Operations Center (SOC) monitoring and incident containment',
        ],
        linkTo: '/resources/edr-xdr-security-guide',
        linkLabel: 'Read EDR & XDR Guide',
      },
      {
        module: 'Resilient Cloud Infrastructure',
        role: 'Compliant Hosting & DR',
        capabilities: [
          'Multi-region Azure, AWS, and GCP architecture in Indian data centers',
          'Automated backup, disaster recovery planning, and compliance posture monitoring',
        ],
        linkTo: '/cloud-solutions',
        linkLabel: 'Explore Cloud Solutions',
      },
    ],
    operationalOutcomes: [
      'Reduced credential and phishing blast radius via Zero Trust access',
      'Faster threat correlation across endpoints, email, and cloud workloads',
      'Audit-ready security posture backed by structured VAPT and compliance controls',
      'High-availability infrastructure built for regulated Indian and global teams',
    ],
    featureImage: serverImg,
    featureImageAlt: 'High-availability financial cloud and security infrastructure',
    ctaTitle: 'Harden Your Financial Security Posture',
    ctaDescription:
      'Speak with Sentr AI security architects about VAPT, IAM/PAM, 24/7 SOC monitoring, or compliant cloud modernization.',
  },
};

export function getIndustryBySlug(slug: string | undefined): IndustryDetailEntry | undefined {
  if (!slug) return undefined;
  return INDUSTRIES_MAP[slug.toLowerCase()];
}

export const ALL_INDUSTRY_DETAIL_SLUGS = Object.keys(INDUSTRIES_MAP);
