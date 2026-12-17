import { FALLBACK_BLOGS, type BlogItem } from '../data/fallbackBlogs';

export const SITE_URL = 'https://sentrai.in';

export interface RouteMeta {
  title: string;
  description: string;
  ogType?: 'website' | 'article';
  canonical?: string;
  jsonLd?: Record<string, unknown>;
}

export interface ResolvedRouteMeta extends RouteMeta {
  ogType: 'website' | 'article';
  canonical: string;
}

export type SeoBlogItem = BlogItem & {
  seo_title?: string;
  seo_description?: string;
  canonical_url?: string;
};

export const DEFAULT_META: RouteMeta = {
  title: 'Sentr AI — Intelligent Monitoring & Enterprise Technology',
  description:
    'Sentr AI builds intelligent monitoring and enterprise technology solutions for modern industry. Aindri is our AI-powered industrial monitoring platform combining computer vision, IoT, and real-time analytics.',
  ogType: 'website',
};

export const ROUTE_META: Record<string, RouteMeta> = {
  '/': DEFAULT_META,
  '/products': {
    title: 'Products & Platforms — Aindri & Industrial Intelligence | Sentr AI',
    description:
      'Explore Sentr AI products led by Aindri, our real-time AI computer vision monitoring platform, and upcoming industrial intelligence modules.',
  },
  '/products/aindri': {
    title: 'Aindri — AI Computer Vision & Industrial Monitoring | Sentr AI',
    description:
      'Aindri turns existing CCTV cameras into 24/7 intelligent monitoring agents for safety, PPE compliance, intrusion detection, and operational analytics.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          name: 'Aindri',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, Linux, Edge',
          description:
            'AI-powered computer vision and intelligent monitoring platform for industrial safety, security, and operational visibility.',
          publisher: { '@type': 'Organization', name: 'Sentr AI', url: SITE_URL },
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Does Aindri work with existing CCTV cameras?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Aindri connects to standard IP and RTSP CCTV cameras without replacing existing camera hardware.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can Aindri run on-premise or in the cloud?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Aindri supports edge/on-premise processing, private cloud, and hybrid deployments with real-time alerting.',
              },
            },
          ],
        },
      ],
    },
  },
  '/products/roadmap': {
    title: 'Product Roadmap — Aindri & Enterprise AI Vision | Sentr AI',
    description:
      'See Sentr AI’s product roadmap across Aindri multi-site vision intelligence, edge orchestration, and Manufapp MES integrations.',
  },
  '/solutions': {
    title: 'Enterprise Technology Solutions | Sentr AI',
    description:
      'Explore Sentr AI solutions across AI & computer vision, Industrial IoT, cloud infrastructure, cybersecurity, hardware, and managed IT.',
  },
  '/solutions/ai': {
    title: 'AI & Computer Vision Solutions | Sentr AI',
    description:
      'Custom computer vision, predictive analytics, and intelligent automation tailored for enterprise and industrial environments.',
  },
  '/solutions/iot': {
    title: 'Industrial IoT & Automation Solutions | Sentr AI',
    description:
      'Real-time sensor telemetry, edge gateways, and industrial IoT monitoring built for connected factories and facilities.',
  },
  '/solutions/enterprise-it': {
    title: 'Enterprise IT & Managed Infrastructure | Sentr AI',
    description:
      'End-to-end enterprise IT infrastructure, Microsoft 365, networking, and managed support services.',
  },
  '/solutions/cybersecurity': {
    title: 'Enterprise Cybersecurity Solutions | Sentr AI',
    description:
      'Zero-trust network security, endpoint protection, compliance monitoring, and threat defense for modern enterprises.',
  },
  '/solutions/hardware': {
    title: 'Enterprise Hardware & Edge Infrastructure (Lenovo) | Sentr AI',
    description:
      'Commercial laptops, desktops, Lenovo ThinkSystem servers, NGFW firewalls, PoE+ switches, and industrial vision cameras supplied and supported by Sentr AI.',
  },
  '/solutions/managed-services': {
    title: '24/7 Managed Services & Infrastructure Operations | Sentr AI',
    description:
      'Continuous infrastructure monitoring, patch governance, 24/7 SOC telemetry, and multi-tier enterprise IT support from Sentr AI.',
  },
  '/solutions/digital-workplace': {
    title: 'Digital Workplace & Modern Collaboration | Sentr AI',
    description:
      'Microsoft 365, Google Workspace, Zero Trust identity security, DLP, and endpoint lifecycle management for hybrid teams.',
  },
  '/solutions/data-analytics': {
    title: 'Operational Data Analytics & Predictive Intelligence | Sentr AI',
    description:
      'Unify Aindri vision events, PLC/SCADA telemetry, and MES production logs into real-time operational dashboards and forecasting.',
  },
  '/cloud-solutions': {
    title: 'Cloud Solutions (AWS, Azure & Google Cloud) | Sentr AI',
    description:
      'Cloud migration, managed AWS/Azure/GCP architecture, DevOps, backup, and cost optimization by Sentr AI.',
  },
  '/industries/manufacturing': {
    title: 'Manufacturing & Smart Factory Solutions | Sentr AI',
    description:
      'AI vision quality inspection, plant safety monitoring, and Manufapp MES integration for modern manufacturing.',
  },
  '/industries/hospitality-healthcare': {
    title: 'Hospitality & Healthcare Solutions | Sentr AI',
    description:
      'Intelligent monitoring, guest & patient safety, and resilient IT infrastructure for hospitality and healthcare.',
  },
  '/industries/industrial-operations': {
    title: 'Industrial Operations & OT/IT Intelligence | Sentr AI',
    description:
      'Unify CCTV computer vision, PLC & OPC-UA telemetry, industrial cybersecurity, and MES execution across multi-site plants.',
  },
  '/industries/logistics-warehousing': {
    title: 'Logistics & Warehousing Intelligence | Sentr AI',
    description:
      'Monitor loading docks, eliminate dispatch discrepancies, and synchronize barcode scanning with AI vision for warehouses.',
  },
  '/industries/automotive': {
    title: 'Automotive & Precision Component Plant Solutions | Sentr AI',
    description:
      'Zero-defect assembly inspection, part traceability, Manufapp MES tool tracking, and shop-floor PPE monitoring for automotive plants.',
  },
  '/industries/pharmaceuticals': {
    title: 'Pharmaceuticals & Serialized Compliance | Sentr AI',
    description:
      'Batch-level track and trace, anti-counterfeiting verification, label inspection, and compliant infrastructure for life sciences.',
  },
  '/industries/financial-services': {
    title: 'Financial Services & Zero Trust Security | Sentr AI',
    description:
      'Protect financial operations with Zero Trust IAM/PAM, EDR/XDR, DLP, VAPT, 24/7 SOC monitoring, and compliant cloud hosting.',
  },
  '/resources': {
    title: 'Resources, Briefs & Architecture Guides | Sentr AI',
    description:
      'Technical briefs, smart factory MES guides, cloud migration playbooks, EDR/XDR security guides, and press recognition from Sentr AI.',
  },
  '/resources/aindri-platform-overview': {
    title: 'Aindri Platform Overview — Technical Brief | Sentr AI',
    description:
      'How Aindri connects to existing IP/CCTV cameras to detect anomalies, monitor PPE and product handling, and trigger snapshot-backed alerts.',
  },
  '/resources/smart-factory-mes-guide': {
    title: 'Smart Factory & Manufapp MES Implementation Guide | Sentr AI',
    description:
      'Practical guide to connecting shop-floor PLCs, energy meters, quality gates, and ERP systems into a unified manufacturing view.',
  },
  '/resources/cloud-migration-checklist': {
    title: 'Enterprise Cloud Migration & Multi-Cloud Checklist | Sentr AI',
    description:
      'Assess workloads, choose between Azure, AWS, and GCP, structure Backup & DR, and govern multi-cloud spend cleanly.',
  },
  '/resources/edr-xdr-security-guide': {
    title: 'EDR, XDR & Zero Trust Security Guide | Sentr AI',
    description:
      'How Endpoint and Extended Detection & Response, MFA, PAM, and 24/7 SOC protect modern enterprise environments.',
  },
  '/resources/siliconindia-feature-2026': {
    title: 'Sentr AI Shortlisted by SiliconIndia Magazine 2026 | Sentr AI',
    description:
      'Sentr AI shortlisted for SiliconIndia Magazine’s Top Company in Intelligent Monitoring System Solution of the Year 2026.',
  },
  '/company/about': {
    title: 'About Sentr AI — Mission, Leadership & Engineering',
    description:
      'Learn about Sentr AI, our Noida engineering team, and how we build reliable AI, IoT, and cloud systems for industry.',
  },
  '/company/partners': {
    title: 'Technology Partners & Alliances | Sentr AI',
    description:
      'Explore Sentr AI’s alliance ecosystem across Microsoft, AWS, Google Cloud, Oracle, Lenovo, and Manufapp.',
  },
  '/company/careers': {
    title: 'Careers at Sentr AI — Join Our Engineering & AI Team',
    description:
      'Explore open roles in AI, computer vision, cloud engineering, and enterprise IT at Sentr AI.',
  },
  '/company/contact': {
    title: 'Contact Sentr AI — Book a Demo or Talk to Sales',
    description:
      'Get in touch with Sentr AI in Noida for Aindri demos, cloud architecture, cybersecurity, or enterprise IT inquiries.',
  },
  '/blog': {
    title: 'Blog & Insights — AI, Cloud & Cybersecurity | Sentr AI',
    description:
      'Practical insights across AI, computer vision, cybersecurity, cloud technology, and modern business IT from Sentr AI.',
  },
  '/privacy': {
    title: 'Privacy Policy | Sentr AI',
    description: 'Privacy Policy detailing how Sentr AI collects, uses, and protects your data.',
  },
  '/terms': {
    title: 'Terms of Service | Sentr AI',
    description: 'Terms of Service governing access to Sentr AI websites, products, and services.',
  },
  '/cookie': {
    title: 'Cookie Policy | Sentr AI',
    description: 'Information about how Sentr AI uses cookies and how you can manage your preferences.',
  },
};

export const PRERENDER_ROUTES: string[] = [
  '/',
  '/products',
  '/products/aindri',
  '/products/roadmap',
  '/solutions',
  '/solutions/ai',
  '/solutions/iot',
  '/solutions/enterprise-it',
  '/solutions/cybersecurity',
  '/solutions/hardware',
  '/solutions/managed-services',
  '/solutions/digital-workplace',
  '/solutions/data-analytics',
  '/cloud-solutions',
  '/industries/manufacturing',
  '/industries/hospitality-healthcare',
  '/industries/industrial-operations',
  '/industries/logistics-warehousing',
  '/industries/automotive',
  '/industries/pharmaceuticals',
  '/industries/financial-services',
  '/resources',
  '/resources/aindri-platform-overview',
  '/resources/smart-factory-mes-guide',
  '/resources/cloud-migration-checklist',
  '/resources/edr-xdr-security-guide',
  '/resources/siliconindia-feature-2026',
  '/company/about',
  '/company/partners',
  '/company/careers',
  '/company/contact',
  '/blog',
  '/privacy',
  '/terms',
  '/cookie',
];

export function normalizePathname(pathname: string): string {
  const pathOnly = (pathname || '/').split(/[?#]/)[0] || '/';
  const withLeadingSlash = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  if (withLeadingSlash.length > 1) {
    return withLeadingSlash.replace(/\/+$/, '') || '/';
  }
  return '/';
}

export function resolveRouteMeta(
  pathname: string,
  blogs: readonly SeoBlogItem[] = FALLBACK_BLOGS
): ResolvedRouteMeta {
  const normalized = normalizePathname(pathname);

  if (normalized.startsWith('/blog/')) {
    const slug = normalized.slice('/blog/'.length);
    const matched = blogs.find((b) => b.slug === slug);
    if (matched) {
      const description =
        matched.seo_description || matched.short_description || DEFAULT_META.description;
      const canonical = matched.canonical_url || `${SITE_URL}/blog/${matched.slug}`;
      return {
        title: matched.seo_title || `${matched.title} | Sentr AI Blog`,
        description,
        ogType: 'article',
        canonical,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: matched.title,
          description,
          url: canonical,
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
          ...(matched.featured_image ? { image: matched.featured_image } : {}),
          datePublished: matched.created_at,
          author: { '@type': 'Organization', name: 'Sentr AI', url: SITE_URL },
          publisher: { '@type': 'Organization', name: 'Sentr AI', url: SITE_URL },
        },
      };
    }

    const blogIndexMeta = ROUTE_META['/blog'] || DEFAULT_META;
    return {
      ...blogIndexMeta,
      ogType: 'article',
      canonical: `${SITE_URL}${normalized}`,
    };
  }

  const meta = ROUTE_META[normalized] || DEFAULT_META;
  const canonical = meta.canonical || `${SITE_URL}${normalized === '/' ? '' : normalized}`;
  return {
    ...meta,
    ogType: meta.ogType || 'website',
    canonical,
  };
}
