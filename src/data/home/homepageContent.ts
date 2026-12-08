/**
 * Homepage content registry — journey destinations and the six-slide
 * cinematic overture.
 *
 * This is the single source of truth for the homepage's editorial sequence.
 * Components import from here rather than hard-coding copy or image paths.
 * All imagery is existing LightSpeed artwork, optimised into the
 * `homepage-carousel-*` files; each slot keeps its intrinsic dimensions so
 * the frame can reserve space before the image loads.
 */

import africaOrbit from '../../assets/images/homepage-carousel-01-africa-orbit.webp';
import aiOrchestration from '../../assets/images/homepage-carousel-02-ai-orchestration.webp';
import enterpriseArchitecture from '../../assets/images/homepage-carousel-03-enterprise-architecture.webp';
import humanAiCollaboration from '../../assets/images/homepage-carousel-04-human-ai-collaboration.webp';
import africanInfrastructure from '../../assets/images/homepage-carousel-05-african-infrastructure.webp';
import pharosLighthouse from '../../assets/images/homepage-carousel-06-pharos-lighthouse.webp';

export interface HomepageJourneyDestination {
  /** Stable section id for tests and anchor links. */
  id: string;
  /** Two-digit editorial index. */
  number: string;
  /** One-word orientation label shown above the destination title. */
  orientation: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
}

export interface HomepageCarouselImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface HomepageCarouselSlide {
  id: string;
  number: string;
  title: string;
  caption: string;
  image: HomepageCarouselImage;
}

/**
 * The five destinations in the customer journey. Copy describes what each
 * surface contains; it does not claim client results, partnerships, or
 * performance outcomes.
 */
export const HOMEPAGE_JOURNEY: readonly HomepageJourneyDestination[] = [
  {
    id: 'what-we-do',
    number: '01',
    orientation: 'Build',
    title: 'What We Do',
    description:
      'AI Company Builder, AI Venture Studios, and AI-native business operations — from strategy and architecture through implementation.',
    href: '/what-we-do',
    linkLabel: 'Explore what we build',
  },
  {
    id: 'pharos',
    number: '02',
    orientation: 'Research',
    title: 'Pharos',
    description:
      'Research, intelligence, governance, and strategic foresight from LightSpeed’s in-house thought-leadership practice.',
    href: '/pharos',
    linkLabel: 'Enter Pharos',
  },
  {
    id: 'who-we-are',
    number: '03',
    orientation: 'Identity',
    title: 'Who We Are',
    description:
      'Leadership, philosophy, people, and the operating model behind the work — including Calm Intelligence and human decision authority.',
    href: '/about',
    linkLabel: 'Understand who we are',
  },
  {
    id: 'insights',
    number: '04',
    orientation: 'Publish',
    title: 'Insights',
    description:
      'Published research, perspectives, and field notes on governed agentic AI, intelligent organisations, and African AI economics.',
    href: '/insights',
    linkLabel: 'Read the research',
  },
  {
    id: 'contact',
    number: '05',
    orientation: 'Converse',
    title: 'Contact',
    description:
      'Start a qualifying conversation about building, governing, or scaling an AI-native capability.',
    href: '/contact',
    linkLabel: 'Start a conversation',
  },
] as const;

/**
 * Exactly six cinematic slides. Replace an image by updating its `image.src`
 * import; the frame, caption, alt text, and dimensions stay in place.
 */
export const HOMEPAGE_CAROUSEL_SLIDES: readonly HomepageCarouselSlide[] = [
  {
    id: 'africa-orbit',
    number: '01',
    title: 'Africa, Connected',
    caption:
      'Digital networks are reshaping how enterprises operate across the continent.',
    image: {
      src: africaOrbit,
      alt: 'Africa seen from orbit, illuminated by an interconnected digital network of light',
      width: 1672,
      height: 941,
    },
  },
  {
    id: 'ai-orchestration',
    number: '02',
    title: 'Orchestrated Intelligence',
    caption:
      'Agents execute inside human-defined boundaries, making coordination visible.',
    image: {
      src: aiOrchestration,
      alt: 'Abstract lattice of orchestrated workflows and agent networks',
      width: 1376,
      height: 768,
    },
  },
  {
    id: 'enterprise-architecture',
    number: '03',
    title: 'AI-Native Architecture',
    caption:
      'Strategy, structure, and systems designed as one operating model.',
    image: {
      src: enterpriseArchitecture,
      alt: 'Architectural rendering of a modular, AI-native enterprise',
      width: 1200,
      height: 896,
    },
  },
  {
    id: 'human-ai-collaboration',
    number: '04',
    title: 'Human Direction',
    caption:
      'Human intent sets the course; intelligent execution carries it.',
    image: {
      src: humanAiCollaboration,
      alt: 'A human figure in a lit control environment, representing human direction',
      width: 1376,
      height: 768,
    },
  },
  {
    id: 'african-infrastructure',
    number: '05',
    title: 'Infrastructure Realism',
    caption:
      'Adoption built for the bandwidth, institutions, and realities that exist.',
    image: {
      src: africanInfrastructure,
      alt: 'Digital infrastructure crossing an African landscape',
      width: 1200,
      height: 896,
    },
  },
  {
    id: 'pharos-lighthouse',
    number: '06',
    title: 'Pharos',
    caption:
      'Evidence-led research and strategic foresight from LightSpeed’s in-house practice.',
    image: {
      src: pharosLighthouse,
      alt: 'A digital lighthouse at dusk, representing research and strategic foresight',
      width: 1672,
      height: 941,
    },
  },
] as const;

/**
 * The three actual homepage sections, in reading order. Used by the
 * scroll-aware section navigation.
 */
export const HOMEPAGE_SECTIONS = [
  { id: 'hero', number: '01', label: 'Introduction' },
  { id: 'hp-journey', number: '02', label: 'The Journey' },
  { id: 'final-cta', number: '03', label: 'Begin a Conversation' },
] as const;

export type HomepageSectionId = (typeof HOMEPAGE_SECTIONS)[number]['id'];
