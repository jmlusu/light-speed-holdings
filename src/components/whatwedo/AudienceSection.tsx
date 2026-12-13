import React from 'react';

import audienceFoundersImage from '../../assets/images/audience_founders_entrepreneurs.jpeg';
import { PlacedMedia } from './PlacedMedia';

interface AudienceSectionProps {
  theme: 'light' | 'dark';
}

interface Audience {
  title: string;
  value: string;
  /** Existing approved audience imagery, where it genuinely fits. */
  image?: { src: string; alt: string };
  slot: string;
  subject: string;
}

const AUDIENCES: Audience[] = [
  {
    title: 'Founders and entrepreneurs',
    value:
      'Turn a venture thesis into an operating company — with the strategy, product and agent workforce to launch.',
    image: {
      src: audienceFoundersImage,
      alt: 'Founders and entrepreneurs building an AI-native venture: early team, product direction and operating model taking shape.',
    },
    slot: 'audience-founders',
    subject:
      'Founders and entrepreneurs building an AI-native venture: early team, product direction and operating model taking shape.',
  },
  {
    title: 'Businesses and enterprise organisations',
    value:
      'Redesign how the organisation works, then deploy intelligent systems into live operations.',
    image: {
      src: '/assets/images/audience_business_leaders_1793515174408.avif',
      alt: 'Business leaders collaborating around an operating model',
    },
    slot: 'audience-business-leaders',
    subject: 'Business and enterprise leaders working through an operating-model redesign.',
  },
  {
    title: 'Investors and venture partners',
    value:
      'Build and validate AI-native ventures with an execution partner who can carry them from concept to operation.',
    image: {
      src: '/assets/images/audience_partners_1793515174751.avif',
      alt: 'Partners reviewing a venture portfolio',
    },
    slot: 'audience-partners',
    subject: 'Investors and venture partners reviewing AI-native venture portfolio options.',
  },
  {
    title: 'Public institutions and development organisations',
    value:
      'Design governed, accountable AI systems for service delivery, research and institutional capability.',
    image: {
      src: '/assets/images/audience_policy_makers_1793515176396.avif',
      alt: 'Policy makers discussing institutional AI governance',
    },
    slot: 'audience-policy-makers',
    subject:
      'Public institutions and development organisations designing governed AI for service delivery.',
  },
  {
    title: 'Researchers and innovation leaders',
    value:
      'Translate research and policy insight into working systems, prototypes and applied programmes.',
    image: {
      src: '/assets/images/audience_researchers_1793515174898.avif',
      alt: 'Researchers collaborating on applied AI work',
    },
    slot: 'audience-researchers',
    subject: 'Researchers and innovation leaders turning applied research into working systems.',
  },
];

/**
 * Section 7 — photographic editorial gallery of five audience categories.
 * Large photographic backgrounds with text overlay, asymmetric composition.
 */
export const AudienceSection: React.FC<AudienceSectionProps> = ({ theme }) => {
  const tone = theme === 'light' ? 'light' : 'dark';

  return (
    <section
      id="who-we-work-with"
      className="wwd-band wwd-band--theme"
      aria-labelledby="wwd-audiences-title"
    >
      <div className="wwd-wrap">
        <header className="wwd-section-head wwd-section-head--split">
          <div>
            <span className="wwd-kicker">Who we work with</span>
            <h2 id="wwd-audiences-title" className="wwd-h2">
              Built for the People Creating What&rsquo;s Next.
            </h2>
          </div>
          <p className="wwd-lead">
            LightSpeed works with the people who create companies, transform institutions and turn
            research into working systems.
          </p>
        </header>

        <div className="wwd-audiences">
          {AUDIENCES.map((audience) => (
            <article className="wwd-audience" key={audience.slot}>
              <div className="wwd-audience-media">
                {audience.image ? (
                  <div className="wwd-audience-photo">
                    <img
                      src={audience.image.src}
                      alt={audience.image.alt}
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <PlacedMedia
                    slot={audience.slot}
                    ratio="4 / 3"
                    tone={tone}
                    subject={audience.subject}
                  />
                )}
              </div>

              <h3 className="wwd-h4">{audience.title}</h3>
              <p className="wwd-small">{audience.value}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AudienceSection;
