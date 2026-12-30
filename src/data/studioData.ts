export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  inquiryValue: string;
  inquiryLabel: string;
  description: string;
  tags: string[];
}

export interface PrincipleItem {
  numeral: string;
  title: string;
  description: string;
}

export type WorkCategory = 'all' | 'software' | 'data' | 'marketing';

export interface WorkItem {
  id: string;
  category: Exclude<WorkCategory, 'all'>;
  label: string;
  year: string;
  title: string;
  description: string;
  variant: 'light-soft' | 'obsidian' | 'stone' | 'charcoal';
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Principles', href: '#principles' },
  { label: 'Selected Works', href: '#works' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'software',
    index: '01',
    title: 'Software Development',
    inquiryValue: 'Software Development',
    inquiryLabel: 'Inquire about Software Development',
    description:
      'Custom web applications, internal operational dashboards, and resilient backend architectures built with clean, maintainable codebases and zero unnecessary bloat.',
    tags: [
      'Web Applications',
      'System Architecture',
      'API & Database Design',
      'Cloud Deployment',
    ],
  },
  {
    id: 'data-ai',
    index: '02',
    title: 'Data & AI Solutions',
    inquiryValue: 'Data & AI',
    inquiryLabel: 'Inquire about Data & AI',
    description:
      'End-to-end data cleaning, executive BI dashboards, predictive customer modeling, and tailored AI/RAG automation that turn raw operational records into clear decisions.',
    tags: [
      'BI Dashboards',
      'Predictive Analytics',
      'Customer Segmentation',
      'AI & RAG Workflows',
    ],
  },
  {
    id: 'marketing',
    index: '03',
    title: 'Digital Marketing & Advertising',
    inquiryValue: 'Digital Marketing & Advertising',
    inquiryLabel: 'Inquire about Marketing & Ads',
    description:
      'Evidence-based customer acquisition through structured Google & Meta ad campaigns, technical SEO audits, and full-funnel conversion attribution.',
    tags: [
      'Paid Search & Social Ads',
      'Technical SEO',
      'ROAS Optimization',
      'Analytics Attribution',
    ],
  },
  {
    id: 'visual-post',
    index: '04',
    title: 'Videography & Photography',
    inquiryValue: 'Videography & Photography',
    inquiryLabel: 'Inquire about Videography & Photography',
    description:
      'Clean, cohesive visual post-production—from commercial video editing and color grading to high-precision photo retouching tailored for brand storytelling and digital campaigns.',
    tags: [
      'Commercial Video Editing',
      'Color Grading',
      'Photo Retouching',
      'Social & Campaign Visuals',
    ],
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    numeral: 'I.',
    title: 'Build with Intent',
    description:
      'Every interface and database schema is instrumented for clarity, speed, and seamless measurement from day one.',
  },
  {
    numeral: 'II.',
    title: 'Decide with Evidence',
    description:
      'We replace guesswork with validated statistical insights, cohort tracking, and transparent reporting.',
  },
  {
    numeral: 'III.',
    title: 'Scale Sustainably',
    description:
      'Growth campaigns are continuously refined against real unit economics and customer retention metrics.',
  },
];

export const WORK_FILTERS: { id: WorkCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'software', label: 'Software' },
  { id: 'data', label: 'Data & AI' },
  { id: 'marketing', label: 'Marketing' },
];

export const WORKS: WorkItem[] = [
  {
    id: 'retail-consolidation',
    category: 'data',
    label: 'DATA / BI',
    year: '2026',
    title: 'Multi-Branch Retail Inventory & Sales Consolidation',
    description:
      'Cross-outlet POS reconciliation and live executive KPI dashboards eliminating stock variance.',
    variant: 'light-soft',
  },
  {
    id: 'financial-portal',
    category: 'software',
    label: 'SOFTWARE',
    year: '2026',
    title: 'Financial Complaint Intelligence Web Portal',
    description:
      'Interactive data storytelling platform analyzing multi-year consumer banking trends.',
    variant: 'obsidian',
  },
  {
    id: 'technical-seo',
    category: 'marketing',
    label: 'SEO & GROWTH',
    year: '2025',
    title: 'Technical SEO & AI Visibility Architecture',
    description:
      'Semantic restructuring and search intent optimization for organic and AI search discovery.',
    variant: 'stone',
  },
  {
    id: 'risk-scoring',
    category: 'data',
    label: 'MACHINE LEARNING',
    year: '2025',
    title: 'Customer Segmentation & Risk Scoring Model',
    description:
      'Behavioral clustering and classification pipelines across 2,500+ financial customer profiles.',
    variant: 'charcoal',
  },
];

export const SERVICE_CHECKBOX_OPTIONS = [
  { value: 'Software Development', label: 'Software Development' },
  { value: 'Data & AI', label: 'Data & AI' },
  { value: 'Digital Marketing & Advertising', label: 'Digital Marketing & Ads' },
  { value: 'Video & Photo Editing', label: 'Video & Photo Editing' },
];
