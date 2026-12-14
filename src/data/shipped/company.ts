/**
 * Company Identity Registry — Canonical Source of Truth
 *
 * Source: brand/tokens/brand-tokens.json + CEO Directives
 * Directive §2, §22 — Single source for all company identity facts
 *
 * DO NOT hardcode these values in components. Import from here.
 */

export interface CompanyIdentity {
  legalName: string;
  shortName: string;
  trademarkDomain: string;
  tagline: string;
  positioning: string;
  geographicProgression: string[];
  northStar: string;
  heroHeadline: string;
  heroSubline: string;
  valueCycle: string[];
  thesis: string;
  foundedYear: number;
  location: string;
  // Canonical role counts (Directive §2)
  totalRoles: number;
  aiAgentCount: number;
  humanCeoCount: number;
  departmentCount: number;
  governanceTiers: number;
}

export const companyIdentity: CompanyIdentity = {
  legalName: 'LightSpeed Holdings Limited',
  shortName: 'LightSpeed Holdings',
  trademarkDomain: 'LightSpeed Holdings Limited™',
  tagline: 'ASPIRE. ACT. ACHIEVE.',
  positioning: 'The AI-native company builder for Southern Africa.',
  geographicProgression: ['Malawi', 'SADC', 'Africa'],
  northStar: 'We build AI-native companies.',
  heroHeadline: 'The AI-Native Orchestrator That Ships.',
  heroSubline: 'Strategy. AI. Execution. Built for Africa and beyond. LightSpeed Holdings builds and scales AI-native solutions that turn bold ideas into real-world impact.',
  valueCycle: [
    'Strategy & Roadmap',
    'AI Design Sprint',
    'Forward-Deployed Engineers',
    'Venture Co-Build',
    'Platform Licensing',
    'Industry Accelerators',
    'Client Portal'
  ],
  thesis: 'Aspire. Act. Achieve.',
  foundedYear: 2024,
  location: 'Lilongwe, Malawi',
  // CANONICAL COUNTS — Directive §2
  // NEVER use stale counts (127, 143, 144, 152)
  totalRoles: 90,
  aiAgentCount: 89,
  humanCeoCount: 1,
  departmentCount: 20,
  governanceTiers: 5,
};

/**
 * Human Authority Statement (Directive §24)
 * Use verbatim in all governance communications
 */
export const humanAuthorityStatement =
  'AI executes. Humans decide.';

/**
 * Hero canonical line (marketing) — formalized 2026-11-28
 * Use verbatim in HeroSection.
 */
export const heroCanonicalLine =
  'Human Direction. Intelligent Execution. Measurable Value';

export const humanAuthorityStatementFull =
  'Agents execute. The Human CEO owns operational intent and final decision authority.';

/**
 * Role breakdown for transparency
 */
export const roleBreakdown = {
  total: 90,
  aiAgents: 89,
  humanCeo: 1,
  departments: 20,
  executives: 15,
  specialists: 73,
  boardMembers: 2,
};

/**
 * Canonical capability & deliverable vocabulary (naming-consistency source of truth).
 *
 * Capability layer = what LightSpeed is/does (used on /about, hero focus).
 * Deliverable layer = what a client receives (used on /what-we-do).
 * Do not reuse a capability name as a deliverable heading or vice versa.
 */
export const capabilityPillars = [
  {
    id: 'ai-company-builder',
    index: '01',
    name: 'AI Company Builder',
    deliverableIds: ['ai-native-companies-ventures', 'ai-products-platforms'],
  },
  {
    id: 'ai-venture-studio',
    index: '02',
    name: 'AI Venture Studio',
    deliverableIds: ['ai-native-companies-ventures'],
  },
  {
    id: 'intelligent-operating-architecture',
    index: '03',
    name: 'Intelligent Operating Architecture',
    deliverableIds: ['enterprise-intelligence', 'intelligent-operations', 'strategy-architecture'],
  },
  {
    id: 'ai-transformation',
    index: '04',
    name: 'AI Transformation',
    deliverableIds: ['ai-agents-workforce-systems', 'enterprise-intelligence', 'intelligent-operations', 'strategy-architecture'],
  },
] as const;

export const deliverables = [
  { id: 'ai-native-companies-ventures', name: 'AI-Native Companies & Ventures' },
  { id: 'ai-products-platforms', name: 'AI Products & Platforms' },
  { id: 'ai-agents-workforce-systems', name: 'AI Agents & Workforce Systems' },
  { id: 'enterprise-intelligence', name: 'Enterprise Intelligence' },
  { id: 'intelligent-operations', name: 'Intelligent Operations' },
  { id: 'strategy-architecture', name: 'Strategy & Architecture' },
] as const;

export default companyIdentity;
