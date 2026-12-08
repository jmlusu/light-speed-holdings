import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, Stagger } from '../../motion';
import { HOMEPAGE_JOURNEY } from '../../data/home/homepageContent';
import { HomepageCarousel } from './HomepageCarousel';

interface JourneySectionProps {
  theme: 'light' | 'dark';
}

/**
 * Section 02 — the LightSpeed journey.
 *
 * The cinematic overture opens the section, then five destinations form an
 * editorial index rather than five oversized service cards. Each destination
 * has one job and one link; the visitor chooses depth without being asked to
 * absorb the contents of the pages here.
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

    <div className="hpx-wrap hpx-journey-inner">
      <Reveal variant="up">
        <header className="hpx-journey-head">
          <div className="hpx-journey-heading">
            <p className="hpx-kicker">
              <span>02</span>
              <span aria-hidden="true" className="hpx-kicker-line" />
              <span>The LightSpeed Journey</span>
            </p>
            <h2 id="hpx-journey-title" className="hpx-display">
              An Operating System for What Comes Next.
            </h2>
          </div>

          <div className="hpx-journey-lead">
            <p>
              Five surfaces, one coherent story. Start with what we build, follow the research
              that informs it, understand the people and philosophy behind it, then begin a
              conversation.
            </p>
            <p className="hpx-journey-lead-note">
              Each destination stands on its own. Together they describe how human intent becomes
              governed, intelligent execution.
            </p>
          </div>
        </header>
      </Reveal>

      <Stagger className="hpx-journey-list">
        {HOMEPAGE_JOURNEY
          .filter(
            (destination) =>
              destination.id !== 'insights' && destination.id !== 'contact',
          )
          .map((destination) => (
          <Link
            key={destination.id}
            to={destination.href}
            className="hpx-destination"
            data-destination={destination.id}
          >
            <span className="hpx-destination-number" aria-hidden="true">
              {destination.number}
            </span>

            <span className="hpx-destination-body">
              <span className="hpx-destination-orientation">{destination.orientation}</span>
              <span className="hpx-destination-title">{destination.title}</span>
              <span className="hpx-destination-description">{destination.description}</span>
            </span>

            <span className="hpx-destination-action">
              <span className="hpx-destination-link">{destination.linkLabel}</span>
              <ArrowUpRight className="hpx-destination-arrow" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </Stagger>
    </div>
  </section>
);

export default JourneySection;
