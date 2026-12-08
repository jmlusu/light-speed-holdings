/**
 * Content model for the standalone Pharos page (/pharos).
 *
 * Editorial articles are NOT duplicated here: they come from
 * `src/components/home/sections/pharosInsightsData.ts`, which already maps each
 * record to its published `/insights/:slug` destination.
 *
 * Everything below describes page-level programmes and planned publications.
 * Entries are explicitly marked `available` or `forthcoming` so proposed
 * material is never presented as published IP.
 */

export interface PharosLibraryCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  /** The kinds of material inside the category (not counts). */
  formats: string[];
  href: string;
  cta: string;
}

/** Section 03 — the four distinct kinds of intellectual resource Pharos publishes. */
export const PHAROS_LIBRARY: PharosLibraryCategory[] = [
  {
    id: 'articles',
    index: '01',
    title: 'Articles & Perspectives',
    description:
      'Original essays, expert commentary and strategic analysis of the developments reshaping industries, institutions and the practice of leadership.',
    formats: ['Essays', 'Commentary', 'Strategic analysis'],
    href: '#latest',
    cta: 'Browse articles',
  },
  {
    id: 'research',
    index: '02',
    title: 'Research & Whitepapers',
    description:
      'Long-form research, industry reports and analytical publications that examine the technological, organizational and economic forces at work.',
    formats: ['Research papers', 'Reports', 'Whitepapers'],
    href: '#research',
    cta: 'View research',
  },
  {
    id: 'frameworks',
    index: '03',
    title: 'Frameworks & Methodologies',
    description:
      'Original frameworks, operating models and practical methodologies developed by LightSpeed Holdings for designing and governing intelligent organizations.',
    formats: ['Frameworks', 'Operating models', 'Methods'],
    href: '#frameworks',
    cta: 'Explore frameworks',
  },
  {
    id: 'briefings',
    index: '04',
    title: 'Intelligence Briefings',
    description:
      'Concise, decision-oriented briefings on emerging technologies, market shifts, policy changes and strategic opportunities.',
    formats: ['Briefings', 'Policy notes', 'Executive summaries'],
    href: '#latest',
    cta: 'Read briefings',
  },
];

export interface PharosFrameworkEntry {
  id: string;
  name: string;
  category: string;
  description: string;
  audience: string;
  application: string;
  status: 'available' | 'forthcoming';
  /** Only set for frameworks that are already documented and published. */
  href?: string;
  cta?: string;
}

/**
 * Section 05 — documented LightSpeed intellectual property plus clearly
 * labelled future publication areas. Forthcoming entries use generic category
 * names, never invented proprietary framework names.
 */
export const PHAROS_FRAMEWORKS: PharosFrameworkEntry[] = [
  {
    id: 'haomtgv',
    name: 'HAOMTGV',
    category: 'Operating architecture',
    description:
      "LightSpeed's documented operating architecture for intelligent organizations — connecting human authority, governed agents, orchestration, memory, sandboxed tools, governance gates and measured value.",
    audience: 'Executives, operators, governance and risk leads',
    application: 'Design, govern and measure an AI-native operating model',
    status: 'available',
    href: '/haomtgv',
    cta: 'Explore framework',
  },
  {
    id: 'ai-adoption-model',
    name: 'AI Adoption Model',
    category: 'AI strategy',
    description:
      'A proposed approach to assessing readiness and sequencing AI adoption across an organization.',
    audience: 'Executives and transformation leads',
    application: 'Readiness assessment and adoption sequencing',
    status: 'forthcoming',
  },
  {
    id: 'ai-governance-methodology',
    name: 'AI Governance Methodology',
    category: 'Governance',
    description:
      'A proposed methodology for governing autonomous systems through scoped authority, approval gates and auditable evidence.',
    audience: 'Governance, risk and compliance leaders',
    application: 'Control design and accountability mapping',
    status: 'forthcoming',
  },
  {
    id: 'enterprise-transformation-model',
    name: 'Enterprise Transformation Model',
    category: 'Transformation',
    description:
      'A proposed model for moving from legacy operations to intelligent, AI-enabled operating models.',
    audience: 'Enterprise leaders and operating teams',
    application: 'Transformation design and change sequencing',
    status: 'forthcoming',
  },
  {
    id: 'ai-native-operating-model',
    name: 'AI-Native Operating Model',
    category: 'Operating design',
    description:
      'A proposed operating-model pattern for organizations where agents hold defined roles inside human-set boundaries.',
    audience: 'Founders, COOs and operating-model designers',
    application: 'Target operating model design',
    status: 'forthcoming',
  },
  {
    id: 'venture-creation-methodology',
    name: 'Venture Creation Methodology',
    category: 'Venture building',
    description:
      'A proposed methodology for taking an AI-native venture from thesis and validation through build and launch.',
    audience: 'Founders and venture teams',
    application: 'Venture design and launch planning',
    status: 'forthcoming',
  },
];

/** Additional framework areas planned for later publication. */
export const PHAROS_FRAMEWORK_PIPELINE = [
  'Organizational design framework',
  'Technology assessment methodology',
] as const;

export interface PharosPublication {
  id: string;
  title: string;
  category: string;
  summary: string;
  format: string;
  status: 'Forthcoming';
  /** Reserved cover ratio, kept until final artwork is commissioned. */
  ratio: string;
  /** Stable image-slot identifier consumed by PharosImage. */
  slot: string;
  /** What the final cover must communicate. */
  subject: string;
}

/**
 * Section 06 — proposed editorial concepts. These are not published and must
 * stay visibly marked as forthcoming. No download links are attached.
 */
export const PHAROS_PUBLICATIONS: PharosPublication[] = [
  {
    id: 'state-of-the-agentic-enterprise',
    title: 'The State of the Agentic Enterprise',
    category: 'Research report',
    summary:
      'A proposed annual assessment of how organizations are moving from AI-assisted tasks to agentic operating models — the roles, controls and measurements that change as agents take on defined work.',
    format: 'Report',
    status: 'Forthcoming',
    ratio: '3 / 4',
    slot: 'pharos-publication-agentic-enterprise',
    subject:
      'A research report cover for an assessment of agentic operating models, with a restrained analytical art direction.',
  },
  {
    id: 'building-ai-native-organizations',
    title: 'Building AI-Native Organizations: Strategy, Structure and Execution',
    category: 'Whitepaper',
    summary:
      'A proposed whitepaper on the strategy, organizational structure and execution disciplines required to operate as an AI-native enterprise rather than a traditional company adding AI tools.',
    format: 'Whitepaper',
    status: 'Forthcoming',
    ratio: '3 / 4',
    slot: 'pharos-publication-ai-native-organizations',
    subject:
      'A whitepaper cover on AI-native organizational design, conveying strategy, structure and execution.',
  },
  {
    id: 'africa-intelligence-economy',
    title: 'Africa and the Emerging Intelligence Economy',
    category: 'Policy paper',
    summary:
      "A proposed policy paper on the infrastructure, talent, governance and investment questions that will shape Africa's position in the emerging intelligence economy.",
    format: 'Policy paper',
    status: 'Forthcoming',
    ratio: '3 / 4',
    slot: 'pharos-publication-africa-intelligence-economy',
    subject:
      'A policy paper cover on Africa and the intelligence economy, with an institutional and forward-looking art direction.',
  },
];

export interface PharosFeaturedWhitepaper {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  abstract: string;
  content: string[];
}

/**
 * Section 06 — published whitepapers, absorbed from the retired /insights
 * index. The full text is delivered in the on-page reader (PharosReaderModal);
 * no download is offered because no PDF is published.
 */
export const PHAROS_FEATURED_WHITEPAPERS: PharosFeaturedWhitepaper[] = [
  {
    id: 'w1',
    title: 'Agentic Enterprise Architecture & Governance v1.1',
    subtitle: 'A Strategic Blueprint for Autonomous Operations',
    category: 'Research Whitepaper',
    readTime: '12 min read',
    date: 'October 2026',
    image: '/assets/images/whitepaper_a_cover_clean_1793817703115.avif',
    abstract:
      'This whitepaper defines a framework for deploying deterministic agent workflows in complex enterprises while retaining human decision authority.',
    content: [
      'As you move from passive software tools to autonomous agents, governance becomes the central design problem. LightSpeed Holdings developed HAOMTGV to keep agent actions bounded, auditable, and aligned with human intent.',
      'Our in-house benchmarks and pilot workflows show how workflow compression can reduce process steps while preserving compliance and data residency controls. These are internal results, not a promise of identical client outcomes.',
      'The five-tier approval matrix escalates strategic decisions to named executives, keeping accountability with human decision-makers.',
    ],
  },
  {
    id: 'w2',
    title: 'Self-Service Market Intelligence & SADC Economic Dynamics',
    subtitle: 'Data Residency and Regional Scale',
    category: 'Geostrategic Analysis',
    readTime: '9 min read',
    date: 'September 2026',
    image: '/assets/images/whitepaper_b_cover_clean_1793817739118.avif',
    abstract:
      'This analysis examines cross-border data residency requirements, economic integration, and self-service intelligence platforms in developing markets.',
    content: [
      'Regional deployments need local intelligence infrastructure that respects data governance requirements and uses suitable machine-learning models.',
      'Pharos compares centralized hyperscale models with distributed edge deployments in resource-constrained environments.',
      'Our analysis favors hybrid architectures with open-weight models for cost efficiency and regulatory compliance. Treat this as a deployment-dependent finding; validate it against your workload, jurisdiction, and quality requirements.',
    ],
  },
];

export interface PharosTopic {
  label: string;
  href: string;
}

/**
 * Section 08 — topic index. Topic-specific pages do not exist yet, so every
 * link resolves to the existing research library rather than a dead route.
 */
export const PHAROS_ALL_TOPICS: PharosTopic[] = [
  { label: 'Agentic AI', href: '#latest' },
  { label: 'AI Strategy', href: '#latest' },
  { label: 'AI Governance & Policy', href: '#latest' },
  { label: 'Intelligent Organizations', href: '#latest' },
  { label: 'AI-Native Enterprises', href: '#latest' },
  { label: 'Digital & Intelligent Transformation', href: '#latest' },
  { label: 'Emerging Technologies', href: '#latest' },
  { label: 'Africa & Innovation', href: '#latest' },
  { label: 'Future of Work', href: '#latest' },
  { label: 'Business Model Innovation', href: '#latest' },
];

export interface PharosPerspectivePillar {
  index: string;
  title: string;
  body: string;
}

/** Section 09 — the intellectual philosophy behind Pharos. */
export const PHAROS_PERSPECTIVE_PILLARS: PharosPerspectivePillar[] = [
  {
    index: '01',
    title: 'Explore',
    body: 'Examine emerging ideas, technologies and developments — and separate signal from noise.',
  },
  {
    index: '02',
    title: 'Interpret',
    body: 'Understand their strategic implications and broader significance for organizations, economies and institutions.',
  },
  {
    index: '03',
    title: 'Anticipate',
    body: 'Identify opportunities, challenges and what comes next — then turn that understanding into decisions.',
  },
];

/** Section 04 — documented HAOMTGV dimensions, sourced from /haomtgv. */
export const HAOMTGV_DIMENSIONS = [
  { letter: 'H', name: 'Human authority' },
  { letter: 'A', name: 'Agents act' },
  { letter: 'O', name: 'Orchestration orders' },
  { letter: 'M', name: 'Memory persists' },
  { letter: 'T', name: 'Tools stay sandboxed' },
  { letter: 'G', name: 'Governance gates' },
  { letter: 'V', name: 'Value verified' },
] as const;
