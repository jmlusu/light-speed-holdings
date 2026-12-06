import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { heroCanonicalLine } from '../../../data/shipped/company';
import heroDay from '../../../assets/images/ValuePropositionBackground_daytime_black.jpg';
import heroNight from '../../../assets/images/ValuePropositionBackground_nighttime_black.jpg';

interface HeroProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  return (
    <section id="hero" className="hp-hero hp-dark" aria-label="LightSpeed Holdings">
      <div className="hp-hero-media" aria-hidden="true">
        <img src={heroDay} alt="" style={{ opacity: isDark ? 0 : 1 }} />
        <img src={heroNight} alt="" style={{ opacity: isDark ? 1 : 0 }} />
      </div>
      <div className="hp-hero-scrim" aria-hidden="true" />

      <div className="hp-wrap hp-hero-inner">
        <div className="hp-hero-top">
          <div>
            <div className="hp-hero-eyebrow">
              <span className="hp-dot" aria-hidden="true" />
              <span className="hp-kicker">AI-Native Operating Model</span>
            </div>

            <h1 className="hp-display hp-hero-title">
              <span>The AI-Native</span>
              <span className="hp-hero-accent">Company</span>
              <span>That Ships.</span>
            </h1>

            <p className="hp-hero-deck">
              Strategy. AI. Execution. Built for Africa and beyond. LightSpeed Holdings builds and
              scales AI-native solutions that turn bold ideas into real-world impact.
            </p>

            <p className="hp-hero-canonical">{heroCanonicalLine}</p>

            <div className="hp-cta-row hp-hero-ctas">
              <Link to="/contact" className="hp-btn hp-btn-primary">
                <span>Contact Us</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link to="/what-we-do" className="hp-btn hp-btn-ghost">
                <span>Explore What We Do</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hp-hero-aside" aria-hidden="true">
            <span className="hp-hero-aside-mark" />
            <span className="hp-hero-aside-text">01 — Orchestration</span>
          </div>
        </div>

        <div className="hp-hero-foot">
          <div className="hp-hero-meta">
            <span>Aspire. Act. Achieve.</span>
            <span>Malawi / Africa / Global</span>
            <span>Est. 2024</span>
          </div>
          <span className="hp-hero-scroll">Scroll</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
