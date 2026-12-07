import React from 'react';
import { WhoWeAreHero } from '../components/WhoWeAreHero';
import { FounderSection } from '../components/FounderSection';
import { OperatingModelSection } from '../components/OperatingModelSection';
import { WhyMalawiSadcSection } from '../components/WhyMalawiSadcSection';
import { MissionVisionValuesSection } from '../components/MissionVisionValuesSection';
import { WhoWeAreCTASection } from '../components/WhoWeAreCTASection';
import { BigImageSection } from '../components/site/BigImageSection';
import { Reveal } from '../motion';
import { humanAuthorityStatement } from '../data/shipped/company';
import './about.css';

interface AboutPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

/**
 * /about — identity, philosophy, and trust.
 *
 * Establishes confidence in the company behind the work. Articulates
 * ASPIRE. ACT. ACHIEVE. meaningfully, explains Calm Intelligence in
 * operational terms, and makes the principle "AI executes. Humans decide."
 * explicit.
 *
 * Honour: canonical data from company-registry.yaml, data/shipped/company.ts,
 * and registries. No invented credentials or outcomes.
 */
export const AboutPage: React.FC<AboutPageProps> = ({ theme, onRequestBriefing }) => {
  return (
    <div className="about-page">
      <Reveal variant="fade"><BigImageSection theme={theme} src="/assets/images/who_we_are_hero_1793818055715.avif" alt="LightSpeed corporate identity" caption="ASPIRE. ACT. ACHIEVE." cinematic /></Reveal>
      <Reveal><WhoWeAreHero theme={theme} /></Reveal>
      <Reveal><FounderSection theme={theme} /></Reveal>
      <Reveal><OperatingModelSection theme={theme} /></Reveal>
      <Reveal><WhyMalawiSadcSection theme={theme} /></Reveal>

      {/* Philosophy section — ASPIRE. ACT. ACHIEVE. and Calm Intelligence */}
      <Reveal>
        <section className="hp-section hp-light" style={{ marginTop: '48px' }} aria-labelledby="hp-philosophy-title">
          <div className="hp-wrap">
            <div className="hp-kicker-row">
              <span className="hp-dot" aria-hidden="true" />
              <span className="hp-kicker hp-cyan">Philosophy</span>
            </div>
            <h2 id="hp-philosophy-title" className="hp-h2">Calm Intelligence: Human-Directed Governance</h2>
            <p className="hp-body-lg">
              Calm Intelligence is our operating philosophy: AI executes. Humans decide.
              Every agent action operates within human-set boundaries. The Human CEO
              owns operational intent and final decision authority. No client-facing
              deliverable ships without human sign-off. Governance is not a brake on
              adoption — it is the precondition that makes adoption safe, accountable,
              and sustainable from Malawi to SADC and beyond.
            </p>
          </div>
        </section>
      </Reveal>

      <Reveal><MissionVisionValuesSection theme={theme} /></Reveal>
      <Reveal><WhoWeAreCTASection theme={theme} /></Reveal>
    </div>
  );
};

export default AboutPage;
