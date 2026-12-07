import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown } from 'lucide-react';
import {
  heroCanonicalLine,
  humanAuthorityStatement,
} from '../../../data/shipped/company';
import heroDay from '../../../assets/images/ValuePropositionBackground_daytime_black.jpg';
import heroNight from '../../../assets/images/ValuePropositionBackground_nighttime_black.jpg';

interface HeroProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

/**
 * Section 01 — the executive introduction.
 *
 * The hero states who LightSpeed is, the philosophy that governs the operating
 * model, and the two journies a visitor can take next. It is intentionally the
 * only above-the-fold decision on the page.
 */
export const Hero: React.FC<HeroProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  return (
    <section id="hero" className="hp-hero hp-dark hpx-hero" aria-label="LightSpeed Holdings">
      <div
        className="hp-hero-media hpx-parallax"
        data-parallax
        data-parallax-speed="0.14"
        aria-hidden="true"
      >
        <img src={heroDay} alt="" style={{ opacity: isDark ? 0 : 1 }} />
        <img src={heroNight} alt="" style={{ opacity: isDark ? 1 : 0 }} />
      </div>
      <div className="hp-hero-scrim" aria-hidden="true" />

      <div className="hp-wrap hp-hero-inner">
        <div className="hp-hero-top">
          <div>
            <div className="hp-hero-eyebrow hpx-hero-enter">
              <span className="hp-dot" aria-hidden="true" />
              <span className="hp-kicker">AI-Native Operating Model</span>
            </div>

            <h1 className="hp-display hp-hero-title">
              <span className="hpx-hero-line">The AI-Native</span>
              <span className="hpx-hero-line hp-hero-accent">Company</span>
              <span className="hpx-hero-line">That Ships.</span>
            </h1>

            <p className="hp-hero-deck hpx-hero-enter">
              Strategy. AI. Execution. Built for Africa and beyond. LightSpeed Holdings builds and
              scales AI-native solutions that turn bold ideas into real-world impact.
            </p>

            <div className="hpx-hero-philosophy hpx-hero-enter">
              <p className="hp-hero-canonical">{humanAuthorityStatement}</p>
              <p className="hpx-hero-canonical-sub">{heroCanonicalLine}</p>
            </div>

            <div className="hp-cta-row hp-hero-ctas hpx-hero-enter">
              <Link to="/what-we-do" className="hp-btn hp-btn-primary">
                <span>Explore What We Build</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link to="/insights" className="hp-btn hp-btn-ghost">
                <span>Read Our Research</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hp-hero-aside" aria-hidden="true">
            <span className="hp-hero-aside-mark" />
            <span className="hp-hero-aside-text">01 — Orchestration</span>
          </div>
        </div>

        <div className="hp-hero-foot hpx-hero-enter">
          <div className="hp-hero-meta">
            <span>Aspire. Act. Achieve.</span>
            <span>Malawi / Africa / Global</span>
            <span>Est. 2024</span>
          </div>
          <a
            href="#hp-journey"
            className="hp-hero-scroll hpx-scroll-cue"
            aria-label="Scroll to the LightSpeed journey"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
