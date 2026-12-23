export interface SuggestedAction {
  label: string;
  query?: string;
  startLead?: boolean;
  inquiryType?: string;
  link?: { to: string; label: string };
}

export interface KnowledgeMatch {
  answer: string;
  inquiryType: string;
  link?: { to: string; label: string };
  suggestions: SuggestedAction[];
}

interface KnowledgeEntry {
  keywords: string[];
  answer: string;
  inquiryType: string;
  link?: { to: string; label: string };
  suggestions: SuggestedAction[];
}

export const INITIAL_SUGGESTIONS: SuggestedAction[] = [
  { label: 'What is Aindri IMS?', query: 'What is Aindri IMS?' },
  { label: 'Cloud & Azure/AWS', query: 'Tell me about your cloud solutions' },
  { label: 'Cybersecurity & SOC', query: 'What cybersecurity services do you offer?' },
  { label: 'Industries we serve', query: 'Which industries do you serve?' },
  { label: 'Request a Demo', startLead: true, inquiryType: 'indri' },
];

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    keywords: ['aindri', 'camera', 'cctv', 'vision', 'monitoring', 'ppe', 'surveillance', 'video'],
    inquiryType: 'indri',
    answer:
      'Aindri IMS turns your existing CCTV and IP cameras into real-time AI operational monitoring—no camera replacement needed. It detects anomalies, PPE gaps, tampering, and handling deviations with instant snapshot-backed alerts.',
    link: { to: '/products/aindri', label: 'Explore Aindri IMS' },
    suggestions: [
      { label: 'Works with my cameras?', query: 'Does Aindri work with existing CCTV cameras?' },
      { label: 'Request an Aindri Demo', startLead: true, inquiryType: 'indri' },
      { label: 'Industries we serve', query: 'Which industries do you serve?' },
    ],
  },
  {
    keywords: ['existing', 'rtsp', 'hardware', 'replace', 'compatible', 'install'],
    inquiryType: 'indri',
    answer:
      'Yes! Aindri connects directly to compatible existing IP/CCTV cameras and RTSP/VMS streams. For full deployments, Sentr AI also supplies and supports Lenovo servers, edge compute nodes, and commercial workstations.',
    link: { to: '/solutions/hardware', label: 'View Hardware Solutions' },
    suggestions: [
      { label: 'Book a free walkthrough', startLead: true, inquiryType: 'indri' },
      { label: 'Cloud & hosting options', query: 'Tell me about your cloud solutions' },
    ],
  },
  {
    keywords: ['cloud', 'azure', 'aws', 'gcp', 'google cloud', 'migration', 'hosting', 'private cloud', 'public cloud', 'backup', 'disaster', 'dr'],
    inquiryType: 'cloud',
    answer:
      'We deliver end-to-end Cloud Solutions across Microsoft Azure, AWS, and Google Cloud—including private & public cloud, managed hosting, migrations, container automation, networking, and Backup & Disaster Recovery with Indian data-center residency.',
    link: { to: '/cloud-solutions', label: 'Explore Cloud Solutions' },
    suggestions: [
      { label: 'Get a cloud quote', startLead: true, inquiryType: 'cloud' },
      { label: 'Cybersecurity & Zero Trust', query: 'What cybersecurity services do you offer?' },
      { label: 'Enterprise IT Services', query: 'What enterprise IT services do you provide?' },
    ],
  },
  {
    keywords: ['cyber', 'security', 'soc', 'vapt', 'vciso', 'edr', 'xdr', 'zero trust', 'firewall', 'iam', 'mfa', 'pam', 'dlp', 'red team', 'threat'],
    inquiryType: 'cybersecurity',
    answer:
      'Our Cybersecurity practice offers 24/7 SOC monitoring, EDR/XDR endpoint protection, Zero Trust IAM/MFA/PAM, DLP, next-gen firewalls, VAPT, Red Teaming, and strategic vCISO consulting.',
    link: { to: '/solutions/cybersecurity', label: 'Explore Cybersecurity' },
    suggestions: [
      { label: 'Talk to a security expert', startLead: true, inquiryType: 'cybersecurity' },
      { label: 'Cloud infrastructure', query: 'Tell me about your cloud solutions' },
      { label: 'Contact details', query: 'How can I contact Sentr AI?' },
    ],
  },
  {
    keywords: ['mes', 'manufapp', 'factory', 'manufacturing', 'plant', 'plc', 'scada', 'opc', 'oee', 'iot', 'barcode', 'sensor'],
    inquiryType: 'indri',
    answer:
      'We integrate Manufapp MES and Industrial IoT (PLC, OPC-UA, SCADA, and 1D/2D barcode scanning) across 9 core modules—inventory, planning, quality inspection, maintenance, and live ERP sync with edge buffering.',
    link: { to: '/industries/manufacturing', label: 'Explore Manufacturing & MES' },
    suggestions: [
      { label: 'Schedule an MES demo', startLead: true, inquiryType: 'indri' },
      { label: 'What is Aindri IMS?', query: 'What is Aindri IMS?' },
      { label: 'Logistics & Warehousing', query: 'How do you help warehouses and logistics?' },
    ],
  },
  {
    keywords: ['warehouse', 'logistics', 'dispatch', 'supply chain', 'forklift', 'dock', 'pallet', 'stock'],
    inquiryType: 'indri',
    answer:
      'For Logistics & Warehousing, Sentr AI pairs Aindri dock monitoring with barcode scanning and live WMS/ERP sync—reducing dispatch discrepancies, catching safety hazards, and reconciling stock in real time.',
    link: { to: '/industries/logistics-warehousing', label: 'Logistics & Warehousing' },
    suggestions: [
      { label: 'Request a warehouse demo', startLead: true, inquiryType: 'indri' },
      { label: 'Automotive solutions', query: 'How do you help automotive plants?' },
    ],
  },
  {
    keywords: ['automotive', 'assembly', 'welding', 'stamping', 'oem', 'traceability'],
    inquiryType: 'indri',
    answer:
      'For Automotive plants, we track micro-stoppages, line bottlenecks, serialized component genealogy, and shop-floor PPE/zone compliance in real time using Aindri and Manufapp MES.',
    link: { to: '/industries/automotive', label: 'Automotive Solutions' },
    suggestions: [
      { label: 'Book a plant walkthrough', startLead: true, inquiryType: 'indri' },
      { label: 'Pharma solutions', query: 'How do you help pharmaceutical companies?' },
    ],
  },
  {
    keywords: ['pharma', 'pharmaceutical', 'label', 'counterfeit', 'batch', 'audit', 'compliance'],
    inquiryType: 'indri',
    answer:
      'For Pharmaceuticals, Sentr AI catches packaging and label errors at line speed, supports anti-counterfeit serialization, and secures regulated data with tamper-evident audit trails and IAM/MFA.',
    link: { to: '/industries/pharmaceuticals', label: 'Pharmaceutical Solutions' },
    suggestions: [
      { label: 'Talk to our team', startLead: true, inquiryType: 'indri' },
      { label: 'Cybersecurity & Audit', query: 'What cybersecurity services do you offer?' },
    ],
  },
  {
    keywords: ['hospital', 'healthcare', 'hotel', 'hospitality', 'guest', 'clinical'],
    inquiryType: 'indri',
    answer:
      'For Hospitality & Healthcare, Sentr AI enhances guest safety, occupancy visibility, and clinical operations through intelligent video analytics and secure enterprise IT infrastructure.',
    link: { to: '/industries/hospitality-healthcare', label: 'Hospitality & Healthcare' },
    suggestions: [
      { label: 'Request a demo', startLead: true, inquiryType: 'indri' },
      { label: 'Industries we serve', query: 'Which industries do you serve?' },
    ],
  },
  {
    keywords: ['industry', 'industries', 'sector', 'sectors', 'serve', 'who do you help'],
    inquiryType: 'general',
    answer:
      'We serve Manufacturing & MES, Industrial Operations, Logistics & Warehousing, Automotive, Hospitality & Healthcare, Pharmaceuticals, and Financial Services.',
    suggestions: [
      { label: 'Logistics & Warehousing', query: 'How do you help warehouses and logistics?' },
      { label: 'Automotive', query: 'How do you help automotive plants?' },
      { label: 'Pharmaceuticals', query: 'How do you help pharmaceutical companies?' },
      { label: 'Talk to Sales', startLead: true, inquiryType: 'general' },
    ],
  },
  {
    keywords: ['enterprise it', 'it services', 'lenovo', 'workstation', 'laptop', 'server', 'support', 'managed', 'workplace'],
    inquiryType: 'enterprise-it',
    answer:
      'Our Enterprise IT Services cover managed infrastructure, digital workplace deployments, networking, Lenovo commercial laptops/servers/edge compute, and responsive ongoing IT support.',
    link: { to: '/solutions/enterprise-it', label: 'Explore Enterprise IT' },
    suggestions: [
      { label: 'Inquire about IT/Hardware', startLead: true, inquiryType: 'enterprise-it' },
      { label: 'Cloud solutions', query: 'Tell me about your cloud solutions' },
    ],
  },
  {
    keywords: ['partner', 'alliance', 'oem', 'integrator', 'channel', 'reseller'],
    inquiryType: 'partnership',
    answer:
      'Sentr AI partners with cloud hyperscalers, system integrators, cybersecurity vendors, and industrial OEMs—offering co-engineered architectures, pre-sales sizing, and direct Noida alliances desk support.',
    link: { to: '/company/partners', label: 'Partner Network' },
    suggestions: [
      { label: 'Become a Partner', startLead: true, inquiryType: 'partnership' },
      { label: 'Contact details', query: 'How can I contact Sentr AI?' },
    ],
  },
  {
    keywords: ['career', 'job', 'hiring', 'intern', 'apply', 'work with'],
    inquiryType: 'general',
    answer:
      'Interested in joining Sentr AI? Explore open roles across AI engineering, IoT, cloud, and cybersecurity on our Careers page.',
    link: { to: '/company/careers', label: 'Explore Careers' },
    suggestions: [
      { label: 'About Sentr AI', query: 'Tell me about Sentr AI' },
      { label: 'Contact details', query: 'How can I contact Sentr AI?' },
    ],
  },
  {
    keywords: ['about', 'who are you', 'company', 'sentr ai', 'sentrai', 'noida', 'where', 'location', 'office'],
    inquiryType: 'general',
    answer:
      'Sentr AI Technologies Pvt. Ltd. is based in Noida (F2, Sector 8, Noida, UP 201301). We unify AI vision monitoring (Aindri IMS), Industrial IoT/MES, Cloud, Cybersecurity, and Enterprise IT under one team.',
    link: { to: '/company/about', label: 'About Sentr AI' },
    suggestions: [
      { label: 'What is Aindri IMS?', query: 'What is Aindri IMS?' },
      { label: 'Contact details', query: 'How can I contact Sentr AI?' },
      { label: 'Request a Demo', startLead: true, inquiryType: 'general' },
    ],
  },
  {
    keywords: ['contact', 'phone', 'email', 'call', 'number', 'address', 'reach'],
    inquiryType: 'general',
    answer:
      'You can reach us at +91 8851847821, email info@sentrai.in, or visit F2, Sector 8, Noida, Uttar Pradesh 201301. Want me to save your contact details so our team calls you back?',
    link: { to: '/company/contact', label: 'Contact Page' },
    suggestions: [
      { label: 'Yes, leave my details', startLead: true, inquiryType: 'general' },
      { label: 'What is Aindri IMS?', query: 'What is Aindri IMS?' },
    ],
  },
  {
    keywords: ['price', 'pricing', 'cost', 'quote', 'budget', 'plan', 'demo', 'trial', 'book', 'schedule', 'talk', 'expert', 'sales'],
    inquiryType: 'general',
    answer:
      'Pricing depends on your site count, camera/workload scope, and selected modules. I can quickly capture your details right here so our team sends a tailored quote or schedules a demo!',
    suggestions: [
      { label: 'Share my details now', startLead: true, inquiryType: 'general' },
      { label: 'What is Aindri IMS?', query: 'What is Aindri IMS?' },
      { label: 'Cloud solutions', query: 'Tell me about your cloud solutions' },
    ],
  },
  {
    keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening'],
    inquiryType: 'general',
    answer:
      'Hello! Ask me anything about Aindri IMS, Cloud, Cybersecurity, MES, or Enterprise IT—or tap a question below.',
    suggestions: INITIAL_SUGGESTIONS,
  },
];

export function getRouteTeaser(pathname: string): string {
  const path = pathname.toLowerCase();
  if (path === '/') return "Hi! I'm Ray — ask me anything!";
  if (path.startsWith('/products/aindri')) return 'Works with your existing CCTV?';
  if (path.startsWith('/cloud-solutions')) return 'Comparing Azure, AWS, or GCP?';
  if (path.startsWith('/solutions/cybersecurity')) return 'Need SOC, VAPT, or Zero Trust?';
  if (path.startsWith('/solutions/enterprise-it')) return 'Need IT support or Lenovo hardware?';
  if (path.startsWith('/solutions/iot')) return 'Connecting PLCs or scanners?';
  if (path.startsWith('/solutions/ai')) return 'Exploring AI for your operations?';
  if (path.startsWith('/industries/manufacturing')) return 'Looking at Manufapp MES?';
  if (path.startsWith('/industries/logistics-warehousing')) return 'Want faster dock verification?';
  if (path.startsWith('/industries/automotive')) return 'Tracking bottlenecks or PPE?';
  if (path.startsWith('/industries/pharmaceuticals')) return 'Need label QA or serialization?';
  if (path.startsWith('/industries/industrial-operations')) return 'Unifying OT & IT visibility?';
  if (path.startsWith('/industries/hospitality-healthcare')) return 'Smarter guest & clinical ops?';
  if (path.startsWith('/industries/financial-services')) return 'Questions on IAM, SOC, or DR?';
  if (path.startsWith('/company/partners')) return 'Interested in partnering?';
  if (path.startsWith('/company/careers')) return 'Looking for open roles?';
  if (path.startsWith('/company/contact')) return 'Want a quick reply from Ray?';
  if (path.startsWith('/company/about')) return 'Want to know about Sentr AI?';
  if (path.startsWith('/blog')) return 'Looking for a topic? Ask Ray!';
  return 'Need help? Ask Ray!';
}

export function getSectionTeaser(el: Element): string | null {
  const text = `${el.className || ''} ${el.getAttribute('aria-label') || ''} ${el.id || ''}`.toLowerCase();
  if (text.includes('ind-detail-challenges') || text.includes('common operational friction')) {
    return 'Solving these friction points?';
  }
  if (text.includes('ind-detail-stack') || text.includes('sector stack')) {
    return 'Want this tailored to your site?';
  }
  if (text.includes('hero')) return null; // keep route default on hero
  if (text.includes('aindri-intro') || text.includes('indri-intro')) {
    return 'Turn CCTV into AI alerts?';
  }
  if (text.includes('how-aindri') || text.includes('how-it-works')) {
    return 'See how Aindri deploys fast?';
  }
  if (text.includes('secondary-services')) {
    return 'Need IT, Cloud, or Security?';
  }
  if (text.includes('industries-showcase') || text.includes('industries we serve')) {
    return 'Which industry are you in?';
  }
  if (text.includes('why-sentrai') || text.includes('why choose')) {
    return 'Want to talk to our experts?';
  }
  if (text.includes('testimonial')) {
    return 'See why 100+ teams trust us!';
  }
  if (text.includes('final-cta')) {
    return 'Ready for a quick demo?';
  }
  if (text.includes('partner')) {
    return 'Want to join our partner network?';
  }
  if (text.includes('faq')) {
    return 'Still have a question? Ask Ray!';
  }
  return null;
}

export function matchKnowledge(userText: string): KnowledgeMatch {
  const lower = userText.toLowerCase().trim();
  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (lower.includes(kw)) {
        score += kw.includes(' ') ? 3 : kw.length >= 5 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore > 0) {
    return {
      answer: bestEntry.answer,
      inquiryType: bestEntry.inquiryType,
      link: bestEntry.link,
      suggestions: bestEntry.suggestions,
    };
  }

  return {
    answer:
      "I can help with Aindri IMS, Cloud (Azure/AWS/GCP), Cybersecurity, Manufacturing MES, Enterprise IT, and Partnerships. Try a suggested question below—or share your details and our experts will answer directly!",
    inquiryType: 'general',
    suggestions: [
      { label: 'What is Aindri IMS?', query: 'What is Aindri IMS?' },
      { label: 'Cloud & Cybersecurity', query: 'What cybersecurity services do you offer?' },
      { label: 'Talk to an Expert', startLead: true, inquiryType: 'general' },
    ],
  };
}
