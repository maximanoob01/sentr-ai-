export interface ProvisionalContentItem {
  id: string;
  route: string;
  file: string;
  section: string;
  description: string;
  neededFromUser: string;
}

export const PROVISIONAL_CONTENT_INVENTORY: ProvisionalContentItem[] = [
  {
    id: 'roadmap-phases-etas',
    route: '/products/roadmap',
    file: 'frontend/src/pages/RoadmapPage.tsx',
    section: 'Directional Product Roadmap Phases & Target Quarters',
    description:
      'Directional phases (Available Now, Q3–Q4 2026 Target, 2027 Horizon) and upcoming Aindri / MES / SOC capability milestones use provisional release timing labels.',
    neededFromUser:
      'Confirm official Sentr AI / Aindri product roadmap milestones, target release quarters, and which upcoming features may be publicly announced.',
  },
  {
    id: 'partners-alliance-logos',
    route: '/company/partners',
    file: 'frontend/src/pages/PartnersPage.tsx',
    section: 'Unlabeled Alliance Logo Grid (alliance logo/1.webp, 3.webp–14.webp)',
    description:
      'Alliance logo files 1.webp and 3.webp through 14.webp (excluding confirmed Microsoft/Azure/AWS/GCP/Oracle/Lenovo/Manufapp/SiliconIndia) currently have generic labels ("Alliance Partner 1"–"Alliance Partner 14") because original asset filenames lack company names.',
    neededFromUser:
      'Provide official partner company names, partnership tiers/designations, alt text, and permissioned descriptions for alliance logo/1.webp and 3.webp–14.webp.',
  },
  {
    id: 'partners-program-tiers',
    route: '/company/partners',
    file: 'frontend/src/pages/PartnersPage.tsx',
    section: 'Partner Network Tracks & Program Criteria',
    description:
      'Partner engagement tracks (Technology Alliances, System Integrators, Industrial Hardware & OEM Partners) describe general collaboration models without formal tier SLAs or commercial rebates.',
    neededFromUser:
      'Confirm official Sentr AI Partner Program tiers, eligibility requirements, and onboarding workflow copy.',
  },
  {
    id: 'resources-downloadable-pdfs',
    route: '/resources and /resources/:slug',
    file: 'frontend/src/data/resourcesData.ts',
    section: 'Technical Brief Datasheets & Whitepaper Downloads',
    description:
      'Resource briefs (/resources/aindri-platform-overview, smart-factory-mes-guide, cloud-migration-checklist, edr-xdr-security-guide) currently route datasheet/whitepaper requests to /company/contact because no downloadable PDF files exist in the repository.',
    neededFromUser:
      'Provide finalized PDF datasheets, architecture whitepapers, and case study PDFs if direct file downloads are desired.',
  },
  {
    id: 'industry-vertical-benchmarks',
    route: '/industries/:slug',
    file: 'frontend/src/data/industriesData.ts',
    section: 'Sector Operational Focus & Vertical Deployment Profiles',
    description:
      'Sector pages for industrial-operations, logistics-warehousing, automotive, pharmaceuticals, and financial-services synthesize verified Sentr AI capabilities with qualitative operational objectives rather than client-specific SLA metrics.',
    neededFromUser:
      'Supply approved customer case studies, sector-specific KPI benchmarks, and named client references if desired for publication.',
  },
  {
    id: 'solution-detail-specs',
    route: '/solutions/:slug',
    file: 'frontend/src/data/solutionsData.ts',
    section: 'Hardware SKU Lists, Managed Services SLAs & Analytics Specifications',
    description:
      'Solution detail pages (/solutions/hardware, managed-services, digital-workplace, data-analytics) summarize existing site offerings without binding SLA percentages or OEM SKU tables.',
    neededFromUser:
      'Confirm Lenovo/OEM hardware catalog highlights, managed service response SLA tiers, and analytics stack details.',
  },
];
