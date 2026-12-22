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
