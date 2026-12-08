import React from 'react';
import { HomepageCarousel } from './HomepageCarousel';
import { EditorialDestinations } from './EditorialDestinations';

interface JourneySectionProps {
  theme: 'light' | 'dark';
}

/**
 * Section 02 — the LightSpeed journey.
 *
 * The cinematic overture opens the section, then three editorial image cards
 * present the site's destinations (What We Do, Who We Are, Pharos) as curated
 * features rather than a conventional link list. Each card has its own
 * artwork, orientation, editorial headline and CTA, and links to an existing
 * route; the visitor chooses depth without being asked to absorb the
 * contents of the pages here.
 *
 * The section keeps its `hp-journey` id so the scroll rail, the hero's
 * "begin the journey" anchor, and deep links all continue to resolve.
 */
export const JourneySection: React.FC<JourneySectionProps> = ({ theme }) => (
  <section
    id="hp-journey"
    className="hpx-journey"
    data-theme={theme}
    aria-labelledby="hpx-journey-title"
  >
    <div className="hpx-journey-overture">
      <HomepageCarousel theme={theme} />
    </div>

    <EditorialDestinations theme={theme} />
  </section>
);

export default JourneySection;
