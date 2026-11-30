import React from 'react';
import { WhoWeAreHero } from '../components/WhoWeAreHero';
import { FounderSection } from '../components/FounderSection';
import { OperatingModelSection } from '../components/OperatingModelSection';
import { WhyMalawiSadcSection } from '../components/WhyMalawiSadcSection';
import { MissionVisionValuesSection } from '../components/MissionVisionValuesSection';
import { WhoWeAreCTASection } from '../components/WhoWeAreCTASection';
import { BigImageSection } from '../components/site/BigImageSection';
import './about.css';

interface AboutPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ theme, onRequestBriefing }) => {
  return (
    <div className="about-page">
      <BigImageSection theme={theme} src="/assets/images/who_we_are_hero_1793818055715.avif" alt="LightSpeed corporate identity" caption="ASPIRE. ACT. ACHIEVE." cinematic />
      <WhoWeAreHero theme={theme} />

      <FounderSection theme={theme} />

      <OperatingModelSection theme={theme} />

      <WhyMalawiSadcSection theme={theme} />

      <MissionVisionValuesSection theme={theme} />

      <WhoWeAreCTASection theme={theme} />
    </div>
  );
};

export default AboutPage;
