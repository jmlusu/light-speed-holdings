import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../../motion';
import {
  HOMEPAGE_EDITORIAL_CARDS,
  type HomepageEditorialCard,
} from '../../data/home/homepageContent';
import { HomepageImagePlaceholder } from './HomepageImagePlaceholder';

/**
 * One editorial gateway card.
 *
 * The whole card is the link: image, index, orientation, title, editorial
 * headline, description and CTA. The accessible name is kept concise with an
 * explicit `aria-label`, so assistive tech hears "What We Do — Explore what
 * we build" instead of the full card text. Every visual state that hover
 * triggers is mirrored on `:focus-visible`, and nothing essential is
 * hover-dependent, so touch visitors read the same content.
 *
 * Image slots resolve through `HomepageImagePlaceholder`: swapping the
 * `image.src` import in `src/data/home/homepageContent.ts` replaces the
 * artwork, and a missing or failed file degrades to the designed placeholder
 * plate instead of a broken frame.
 */
const EditorialCard: React.FC<{ card: HomepageEditorialCard; index: number }> = ({
  card,
  index,
}) => (
  <Reveal variant="up" delay={index * 120} className="hpx-card-slot">
    <Link
      to={card.href}
      className="hpx-card"
      data-card={card.id}
      aria-label={`${card.title} — ${card.ctaLabel}`}
    >
      <HomepageImagePlaceholder
        src={card.image.src}
        alt={card.image.alt}
        ratio={card.image.ratio}
        label={card.title}
        description={card.image.alt}
        loading="lazy"
        width={card.image.width}
        height={card.image.height}
        sizes="(min-width: 1024px) 52vw, (min-width: 768px) 100vw, 100vw"
        className="hpx-card-media"
      />

      <span className="hpx-card-scrim" aria-hidden="true" />

      <div className="hpx-card-content">
        <span className="hpx-card-meta">
          <span className="hpx-card-number">{card.number}</span>
          <span className="hpx-card-rule" aria-hidden="true" />
          <span className="hpx-card-orientation">{card.orientation}</span>
        </span>

        <div className="hpx-card-text">
          <h3 className="hpx-card-title">{card.title}</h3>
          <p className="hpx-card-headline">{card.headline}</p>
          <p className="hpx-card-description">{card.description}</p>
        </div>

        <span className="hpx-card-cta">
          <span className="hpx-card-cta-label">{card.ctaLabel}</span>
          <ArrowUpRight className="hpx-card-arrow" aria-hidden="true" />
        </span>
      </div>
    </Link>
  </Reveal>
);

interface EditorialDestinationsProps {
  /** Retained for section-level theme propagation; the plates stay cinematic. */
  theme: 'light' | 'dark';
}

/**
 * Section 02 — "Explore Lightspeed": three image-led editorial gateways.
 *
 * Composition is deliberately asymmetric: the first card (What We Do) runs as
 * a large feature across both grid rows, with Who We Are and Pharos stacked
 * beside it. On tablet the feature becomes a full-width banner over two half
 * cards; on mobile the three stack vertically. The composition lives in CSS
 * (`:first-child`), so reordering the registry reorders the layout with it.
 *
 * Reveals reuse the shared motion system: the header draws its divider line,
 * then the cards enter in sequence with a slight stagger, and each image
 * wipes in behind its text. All of it collapses to static states under
 * `prefers-reduced-motion`.
 */
export const EditorialDestinations: React.FC<EditorialDestinationsProps> = () => (
  <div className="hpx-wrap hpx-journey-inner hpx-editorial">
    <Reveal as="header" variant="up" className="hpx-journey-head hpx-editorial-head">
      <div className="hpx-journey-heading">
        <p className="hpx-kicker">
          <span>02</span>
          <span aria-hidden="true" className="hpx-kicker-line" />
          <span>Explore Lightspeed</span>
        </p>
        <h2 id="hpx-journey-title" className="hpx-display">
          Intelligence. Identity. Perspective.
        </h2>
      </div>

      <div className="hpx-journey-lead">
        <p>
          Discover what we build, the people and philosophy behind our work, and the
          research shaping our perspective on intelligent organisations.
        </p>
        <p className="hpx-journey-lead-note">
          Each destination stands on its own. Together they describe how human intent
          becomes governed, intelligent execution.
        </p>
      </div>
    </Reveal>

    <nav className="hpx-editorial-grid" aria-label="Explore Lightspeed">
      {HOMEPAGE_EDITORIAL_CARDS.map((card, index) => (
        <EditorialCard key={card.id} card={card} index={index} />
      ))}
    </nav>
  </div>
);

export default EditorialDestinations;
