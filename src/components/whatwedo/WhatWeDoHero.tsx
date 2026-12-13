import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowRight } from 'lucide-react';

import { PlacedMedia } from './PlacedMedia';
import { WHATWEDO_IMAGES } from './media';

import lightspeedMalawiHallway from '../../assets/images/lightspeed-malawi-hallway.webp';

interface WhatWeDoHeroProps {
  theme: 'light' | 'dark';
  onRequestBriefing?: (summary?: string) => void;
}

/**
 * Section 1 — editorial hero. cinematic composition with headline over image.
 */
export const WhatWeDoHero: React.FC<WhatWeDoHeroProps> = ({ theme, onRequestBriefing }) => {
  const tone = theme === 'light' ? 'light' : 'dark';

  return (
    <section id="top" className="wwd-hero wwd-band--theme" aria-labelledby="wwd-hero-title">
      <div className="wwd-hero-photo-bg" aria-hidden="true" style={{ backgroundImage: `url(${lightspeedMalawiHallway})` }} />
      <div className="wwd-hero-photo-scrim" aria-hidden="true" />
      <div className="wwd-wrap">
        <div className="wwd-hero-grid">
          <div className="wwd-hero-title-col">
            <span className="wwd-kicker">AI-Native Company Builder</span>
            <h1 id="wwd-hero-title" className="wwd-display">
              We Build What Comes Next.
            </h1>
          </div>

          <div className="wwd-hero-aside">
            <p className="wwd-lead">
              From AI-native companies and intelligent ventures to enterprise transformation and
              autonomous operating systems, LightSpeed turns ambitious ideas into real-world
              execution.
            </p>

            <div className="wwd-cta-row">
              <a href="#what-we-build" className="wwd-btn wwd-btn--primary">
                <span>Explore What We Build</span>
                <ArrowRight aria-hidden="true" />
              </a>
              <Link to="/contact" className="wwd-btn wwd-btn--ghost">
                <span>Start a Conversation</span>
              </Link>
            </div>

            {onRequestBriefing && (
              <button
                type="button"
                className="wwd-text-button"
                onClick={() => onRequestBriefing('What We Do — executive briefing')}
              >
                Prefer a briefing? Request an executive briefing
              </button>
            )}
          </div>
        </div>

        <div className="wwd-hero-focus" aria-label="Two areas of emphasis">
          <a href="#ai-company-builder" className="wwd-focus-card">
            <span className="wwd-focus-index" aria-hidden="true">01</span>
            <span className="wwd-focus-body">
              <span className="wwd-focus-title">AI Company Builder & Venture Studios</span>
              <span className="wwd-focus-copy">
                Design, build, launch and operate AI-native companies and ventures.
              </span>
            </span>
            <ArrowDownRight className="wwd-focus-arrow" aria-hidden="true" />
          </a>

          <a href="#ai-transformation" className="wwd-focus-card">
            <span className="wwd-focus-index" aria-hidden="true">02</span>
            <span className="wwd-focus-body">
              <span className="wwd-focus-title">AI Transformation & Intelligent Systems</span>
              <span className="wwd-focus-copy">
                Redesign operations and deploy intelligent systems inside established organisations.
              </span>
            </span>
            <ArrowDownRight className="wwd-focus-arrow" aria-hidden="true" />
          </a>
        </div>

        <PlacedMedia
          slot="what-we-build-hero"
          ratio="21 / 9"
          tone={tone}
          className="wwd-hero-media"
          subject="A cinematic composition of an AI-native company being built: strategy, product, agent systems and operating infrastructure converging into a working enterprise. No generic robots, stock handshakes or familiar AI illustrations."
          image={WHATWEDO_IMAGES.hero}
          loading="eager"
          fetchPriority="high"
        />
      </div>
    </section>
  );
};

export default WhatWeDoHero;
