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
}

const INSIGHTS_LIBRARY = '/insights';

export const PHAROS_FEATURED_ARTICLE: PharosEditorialArticle = {
  id: 'featured-01',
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
  },
};

export const PHAROS_LATEST_ARTICLES: PharosEditorialArticle[] = [
  {
    id: 'latest-01',
    category: 'AI GOVERNANCE & POLICY',
    title: 'Governing the Age of Autonomous Intelligence',
    excerpt:
      'As AI systems become increasingly autonomous, traditional approaches to technology governance are no longer sufficient. Explore the emerging principles, accountability frameworks, and policy questions shaping responsible agentic AI.',
    date: 'April 2025',
    readTime: '6 min',
    href: `${INSIGHTS_LIBRARY}/governing-age-autonomous-intelligence`,
    image: {
      src: pharosGov,
      alt: 'Brass balance scales on a marble desk, representing accountability and governed intelligence',
    },
  },
  {
    id: 'latest-02',
    category: 'DIGITAL TRANSFORMATION',
    title: 'From Digital Transformation to Intelligent Transformation',
    excerpt:
      'The next phase of organizational transformation is not simply about digitizing processes. It is about redesigning how organizations think, operate, learn, and create value through intelligent systems.',
    date: 'March 2025',
    readTime: '7 min',
    href: `${INSIGHTS_LIBRARY}/digital-to-intelligent-transformation`,
    image: {
      src: pharosCanonical,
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
];
