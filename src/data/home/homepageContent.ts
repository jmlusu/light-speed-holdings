/**
 * Homepage content registry — the three editorial destination cards and the
 * six-slide cinematic overture.
 *
 * This is the single source of truth for the homepage's editorial sequence.
 * Components import from here rather than hard-coding copy or image paths.
 *
 * Replacing a card image: swap its `image.src` import below — the frame, alt
 * text, ratio and dimensions stay in place. A missing or failed file
 * resolves to the designed placeholder plate through
 * `HomepageImagePlaceholder`, never a broken image.
 */

import africaOrbit from '../../assets/images/homepage-carousel-01-africa-orbit.webp';
import aiOrchestration from '../../assets/images/homepage-carousel-02-ai-orchestration.webp';
import enterpriseArchitecture from '../../assets/images/homepage-carousel-03-enterprise-architecture.webp';
import humanAiCollaboration from '../../assets/images/homepage-carousel-04-human-ai-collaboration.webp';
import africanInfrastructure from '../../assets/images/homepage-carousel-05-african-infrastructure.webp';
import pharosLighthouse from '../../assets/images/homepage-carousel-06-pharos-lighthouse.webp';
import fullLogo from '../../assets/images/Full_logo.png';

import whatWeBuildHero from '../../assets/images/what-we-build-hero.webp';
import whoWeAreArchitecture from '../../assets/images/who_hero_pure_arch_1793818071154.jpg';
import pharosLighthouseCard from '../../assets/images/homepage-editorial-03-pharos.jpg';

/** Brand stamp overlaid on every cinematic overture slide (slides 1–6). */
export const HOMEPAGE_CAROUSEL_LOGO = fullLogo;

export interface HomepageEditorialImage {
  /** Vite-resolved image URL. */
  src: string;
  /** Semantic alt text — describes the scene, not the layout. */
  alt: string;
  /** Display ratio intent for the reserved slot, e.g. "16 / 9". */
  ratio: string;
  width: number;
  height: number;
}

export interface HomepageEditorialCard {
  /** Stable card id for tests, anchors, and data attributes. */
  id: string;
  /** Two-digit editorial index. */
  number: string;
  /** Orientation label shown beside the index (uppercased in CSS). */
  orientation: string;
  /** Destination page name. */
  title: string;
  /** Editorial statement beneath the title. */
  headline: string;
  description: string;
  /** Existing route only — never a new path. */
  href: string;
  ctaLabel: string;
  image: HomepageEditorialImage;
}

export interface HomepageCarouselImage {
  /** Vite-resolved image URL. */
  src: string;
  /** Semantic alt text — describes the scene, not the layout. */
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
 * The three editorial gateways on the homepage. Copy describes what each
 * surface contains; it does not claim client results, partnerships, or
 * performance outcomes. The first entry renders as the large feature card
 * in the asymmetric grid.
 */
export const HOMEPAGE_EDITORIAL_CARDS: readonly HomepageEditorialCard[] = [
  {
    id: 'what-we-do',
    number: '01',
    orientation: 'Build',
    title: 'What We Do',
    headline: 'We Build What Comes Next.',
    description:
      'AI Company Builder, AI Venture Studios, and AI-native business operations. From strategy and architecture to implementation and intelligent execution.',
    href: '/what-we-do',
    ctaLabel: 'Explore what we build',
    image: {
      src: whatWeBuildHero,
      alt: 'Monumental enterprise campus at night, traced with cyan light and digital infrastructure',
      ratio: '16 / 9',
      width: 1916,
      height: 821,
    },
  },
  {
    id: 'who-we-are',
    number: '02',
    orientation: 'Identity',
    title: 'Who We Are',
    headline: 'Human Intent. Intelligent Execution.',
    description:
      'Discover the leadership, philosophy, principles, and operating architecture behind LightSpeed Holdings, including Calm Intelligence and human decision authority.',
    href: '/about',
    ctaLabel: 'Understand who we are',
    image: {
      src: whoWeAreArchitecture,
      alt: 'Symmetrical contemporary institutional campus at dusk, reflected in still water',
      ratio: '16 / 9',
      width: 1376,
      height: 768,
    },
  },
  {
    id: 'pharos',
    number: '03',
    orientation: 'Research & Foresight',
    title: 'Pharos',
    headline: 'Intelligence. Perspective. Foresight.',
    description:
      'Research, intelligence, governance, and strategic foresight exploring governed agentic AI, intelligent organisations, and the future of African enterprise.',
    href: '/pharos',
    ctaLabel: 'Explore Pharos',
    image: {
      src: pharosLighthouseCard,
      alt: 'Digital lighthouse on a rocky coast at dusk, its beam crossing a networked sky',
      ratio: '16 / 9',
      width: 1672,
      height: 941,
    },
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
