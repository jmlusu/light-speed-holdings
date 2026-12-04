/**
 * Editorial data for the homepage Pharos — Insights section.
 *
 * Each entry links to its published article in the research library
 * (`/insights/:slug`); the excerpt matches the published article's `dek`.
 * Image slots are deliberate, replaceable placeholders — swapping in final
 * artwork never changes the layout.
 */

import pharosFeatured from '../../../assets/images/pharos_ai_orchestration_1793514971486.jpg';
import pharosGov from '../../../assets/images/pharos_ai_governance_1793514972204.jpg';
import pharosAfrica from '../../../assets/images/pharos_africa_infrastructure_1793514971621.jpg';
import pharosCanonical from '../../../assets/images/pharos_canonical_architecture_1793817675241.jpg';

export interface PharosImageSlot {
  /** Short name for the replaceable visual slot. */
  label: string;
  /** What the final editorial image should show. */
  description: string;
  /** CSS aspect ratio reserved by the placeholder. */
  ratio: string;
 * Editorial artwork is imported statically from the assets directory so Vite
 * fingerprints and bundles it; the card reserves the image ratio in CSS.
 */

import featuredAgenticAI from '../../../assets/images/pharos_africa_digital_network_from_orbit_hsec.png';
import aiGovernance from '../../../assets/images/pharos_governing_the_age_of_autonomous_intelligence_hsec.jpg';
import intelligentTransformation from '../../../assets/images/pharos_from_digital_transformation_to_intelligent_transformation_hsec.jpg';
import africaIntelligence from '../../../assets/images/pharos_africa_place_in_the_next_intelligence _revolution_hsec.jpg';

export interface PharosEditorialImage {
  /** Vite-resolved static asset URL. */
  src: string;
  /** Descriptive alternative text for the editorial image. */
  alt: string;
}

export interface PharosEditorialArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  /** Publication month, matching the article's `publishedAt` in src/data/insights.ts. */
  date: string;
  readTime: string;
  /** Destination: the published article in the research library. */
  href: string;
  image: {
    src: string;
    alt: string;
  };
  image: PharosEditorialImage;
}

const INSIGHTS_LIBRARY = '/insights';

export const PHAROS_FEATURED_ARTICLE: PharosEditorialArticle = {
  id: 'featured-01',
  id: 'agentic-organization',
  category: 'AI & THE FUTURE OF WORK',
  title: 'Beyond Automation: The Rise of the Agentic Organization',
  excerpt:
    'Artificial intelligence is moving beyond tools that respond to instructions. Autonomous agents are beginning to reshape how organizations operate, make decisions, and deliver value. Explore what this shift means for the next generation of intelligent enterprises.',
  date: 'May 2025',
  readTime: '8 min read',
  href: `${INSIGHTS_LIBRARY}/beyond-automation`,
  image: {
    src: pharosFeatured,
    alt: 'Interconnected digital network nodes forming a visual representation of an agentic organization',
  date: 'December 2026',
  readTime: '8 min read',
  href: '/insights/rise-of-the-agentic-organization',
  image: {
    src: featuredAgenticAI,
    alt: 'Africa seen from orbit, illuminated by an interconnected digital network of light',
  },
};

export const PHAROS_LATEST_ARTICLES: PharosEditorialArticle[] = [
  {
    id: 'latest-01',
    id: 'autonomous-intelligence',
    category: 'AI GOVERNANCE & POLICY',
    title: 'Governing the Age of Autonomous Intelligence',
    excerpt:
      'As AI systems become increasingly autonomous, traditional approaches to technology governance are no longer sufficient. Explore the emerging principles, accountability frameworks, and policy questions shaping responsible agentic AI.',
    date: 'April 2025',
    readTime: '6 min',
    href: `${INSIGHTS_LIBRARY}/governing-age-autonomous-intelligence`,
    image: {
      src: pharosGov,
    date: 'December 2026',
    readTime: '6 min',
    href: '/insights/governing-autonomous-intelligence',
    image: {
      src: aiGovernance,
      alt: 'Brass balance scales on a marble desk, representing accountability and governed intelligence',
    },
  },
  {
    id: 'latest-02',
    id: 'intelligent-transformation',
    category: 'DIGITAL TRANSFORMATION',
    title: 'From Digital Transformation to Intelligent Transformation',
    excerpt:
      'The next phase of organizational transformation is not simply about digitizing processes. It is about redesigning how organizations think, operate, learn, and create value through intelligent systems.',
    date: 'March 2025',
    readTime: '7 min',
    href: `${INSIGHTS_LIBRARY}/digital-to-intelligent-transformation`,
    image: {
      src: pharosCanonical,
    date: 'December 2026',
    readTime: '7 min',
    href: '/insights/digital-to-intelligent-transformation',
    image: {
      src: intelligentTransformation,
      alt: 'Modern city skyline at dusk, representing organizational and digital transformation',
    },
  },
  {
    id: 'latest-03',
    category: 'AFRICA & EMERGING TECHNOLOGIES',
    title: "Africa's Place in the Next Intelligence Revolution",
    excerpt:
      'The global AI transition presents Africa with both opportunities and structural challenges. Explore the infrastructure, policy, talent, and innovation priorities that will influence the continent\'s position in the emerging intelligence economy.',
    date: 'February 2025',
    readTime: '9 min',
    href: `${INSIGHTS_LIBRARY}/africa-place-next-intelligence-revolution`,
    image: {
      src: pharosAfrica,
      alt: 'African savannah landscape with infrastructure and connectivity symbols',
    },
  },
];

export const PHAROS_BENEFITS = [
  {
    title: 'Strategic Perspectives',
    body:
      'Understand emerging technology trends and their implications for business strategy, leadership, and organizational competitiveness.',
  },
  {
    title: 'Research & Analysis',
    body:
      'Access thoughtful analysis of agentic AI, intelligent systems, digital transformation, and the forces reshaping industries.',
  },
  {
    title: 'Policy & Governance',
    body:
      'Explore the policy frameworks, governance models, ethical considerations, and institutional questions surrounding the adoption of AI.',
  },
  {
    title: 'Future-Focused Intelligence',
    body:
      'Identify emerging opportunities, anticipate technological shifts, and develop a clearer understanding of what lies ahead.',
  },
];

export const PHAROS_TOPICS = [
  { label: 'Agentic AI', href: '/insights/topic/agentic-ai' },
  { label: 'AI Strategy', href: '/insights/topic/ai-strategy' },
  { label: 'AI Governance & Policy', href: '/insights/topic/ai-governance' },
  { label: 'Digital Transformation', href: '/insights/topic/digital-transformation' },
  { label: 'Intelligent Organizations', href: '/insights/topic/intelligent-organizations' },
  { label: 'Emerging Technologies', href: '/insights/topic/emerging-technologies' },
  { label: 'Africa & Innovation', href: '/insights/topic/africa-innovation' },
    id: 'africa-intelligence-revolution',
    category: 'AFRICA & EMERGING TECHNOLOGIES',
    title: "Africa's Place in the Next Intelligence Revolution",
    excerpt:
      "The global AI transition presents Africa with both opportunities and structural challenges. Explore the infrastructure, policy, talent, and innovation priorities that will influence the continent's position in the emerging intelligence economy.",
    date: 'December 2026',
    readTime: '9 min',
    href: '/insights/africa-next-intelligence-revolution',
    image: {
      src: africaIntelligence,
      alt: 'Acacia tree silhouetted against the African savannah at sunset',
    },
  },
];

export interface PharosBenefit {
  title: string;
  body: string;
}

export const PHAROS_BENEFITS: PharosBenefit[] = [
  {
    title: 'Strategic Perspectives',
    body: 'Understand emerging technology trends and their implications for business strategy, leadership, and organizational competitiveness.',
  },
  {
    title: 'Research & Analysis',
    body: 'Access thoughtful analysis of agentic AI, intelligent systems, digital transformation, and the forces reshaping industries.',
  },
  {
    title: 'Policy & Governance',
    body: 'Explore the policy frameworks, governance models, ethical considerations, and institutional questions surrounding the adoption of AI.',
  },
  {
    title: 'Future-Focused Intelligence',
    body: 'Identify emerging opportunities, anticipate technological shifts, and develop a clearer understanding of what lies ahead.',
  },
];

export interface PharosTopic {
  label: string;
  href: string;
}

/** Static topic links; they resolve to the existing research library for now. */
export const PHAROS_TOPICS: PharosTopic[] = [
  { label: 'Agentic AI', href: INSIGHTS_LIBRARY },
  { label: 'AI Strategy', href: INSIGHTS_LIBRARY },
  { label: 'AI Governance & Policy', href: INSIGHTS_LIBRARY },
  { label: 'Digital Transformation', href: INSIGHTS_LIBRARY },
  { label: 'Intelligent Organizations', href: INSIGHTS_LIBRARY },
  { label: 'Emerging Technologies', href: INSIGHTS_LIBRARY },
  { label: 'Africa & Innovation', href: INSIGHTS_LIBRARY },
];
