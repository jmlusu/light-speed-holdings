import React from 'react';
import { WhoWeAreHero } from '../components/WhoWeAreHero';
import { FounderSection } from '../components/FounderSection';
import { ConsultingDisciplineSection } from '../components/ConsultingDisciplineSection';
import { OperatingModelSection } from '../components/OperatingModelSection';
import { WhyMalawiSadcSection } from '../components/WhyMalawiSadcSection';
import { PhilosophySection } from '../components/PhilosophySection';
import { MissionVisionValuesSection } from '../components/MissionVisionValuesSection';
import { WhoWeAreCTASection } from '../components/WhoWeAreCTASection';
import { BigImageSection } from '../components/site/BigImageSection';
import { Reveal } from '../motion';
import './about.css';

interface AboutPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

/**
 * /about — identity, philosophy, and trust.
 *
 * Establishes confidence in the company behind the work by first establishing
 * the record behind the founder: the Accenture years in Washington, D.C., the
 * named Fortune 500 and public-sector engagements, the engineering education,
 * and the research discipline that preceded both. Then the operating model,
 * the regional argument, the Calm Intelligence philosophy ("AI executes.
 * Humans decide." is rendered from the canonical statement, not retyped), and
 * mission, vision and values.
 *
 * Honour: founder facts come from `data/shipped/founder.ts`, which cites the
 * master resume and biography; company facts come from company-registry.yaml
 * and data/shipped/company.ts. No invented credentials or outcomes.
 */
export const AboutPage: React.FC<AboutPageProps> = ({ theme, onRequestBriefing }) => {
  return (
    <div className="about-page">
      <Reveal variant="fade">
        <BigImageSection
          theme={theme}
          src="/assets/images/who_we_are_hero_1793818055715.avif"
          alt="LightSpeed corporate identity"
          caption="ASPIRE. ACT. ACHIEVE."
          cinematic
        />
      </Reveal>
      <Reveal><WhoWeAreHero theme={theme} /></Reveal>
      <Reveal><FounderSection theme={theme} /></Reveal>
      <Reveal><ConsultingDisciplineSection theme={theme} /></Reveal>
      <Reveal><OperatingModelSection theme={theme} /></Reveal>
      <Reveal><WhyMalawiSadcSection theme={theme} /></Reveal>
      <Reveal><PhilosophySection theme={theme} /></Reveal>
      <Reveal><MissionVisionValuesSection theme={theme} /></Reveal>
      <Reveal><WhoWeAreCTASection theme={theme} /></Reveal>
    </div>
  );
};

export default AboutPage;
