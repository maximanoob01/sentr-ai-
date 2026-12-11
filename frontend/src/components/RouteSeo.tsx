import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface RouteMeta {
  title: string;
  description: string;
  jsonLd?: Record<string, unknown>;
}

const SITE_URL = 'https://sentrai.in';

const DEFAULT_META: RouteMeta = {
  title: 'Sentr AI — Intelligent Monitoring & Enterprise Technology',
  description:
    'Sentr AI builds intelligent monitoring and enterprise technology solutions for modern industry. Aindri is our AI-powered industrial monitoring platform combining computer vision, IoT, and real-time analytics.',
};

const ROUTE_META: Record<string, RouteMeta> = {
  '/': DEFAULT_META,
  '/products/aindri': {
    title: 'Aindri — AI Computer Vision & Industrial Monitoring | Sentr AI',
    description:
      'Aindri turns existing CCTV cameras into 24/7 intelligent monitoring agents for safety, PPE compliance, intrusion detection, and operational analytics.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Aindri',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Linux, Edge',
      description:
        'AI-powered computer vision and intelligent monitoring platform for industrial safety, security, and operational visibility.',
      publisher: { '@type': 'Organization', name: 'Sentr AI', url: SITE_URL },
    },
  },
  '/solutions': {
    title: 'Enterprise Technology Solutions | Sentr AI',
    description:
      'Explore Sentr AI solutions across AI & computer vision, Industrial IoT, cloud infrastructure, cybersecurity, and enterprise IT.',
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
  '/company/about': {
    title: 'About Sentr AI — Mission, Leadership & Engineering',
    description:
      'Learn about Sentr AI, our Noida engineering team, and how we build reliable AI, IoT, and cloud systems for industry.',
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

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export const RouteSeo: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] || DEFAULT_META;
    const canonicalUrl = `${SITE_URL}${pathname === '/' ? '' : pathname}`;

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const existingScript = document.getElementById('route-jsonld');
    if (existingScript) existingScript.remove();

    if (meta.jsonLd) {
      const script = document.createElement('script');
      script.id = 'route-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(meta.jsonLd);
      document.head.appendChild(script);
    }
  }, [pathname]);

  return null;
};
