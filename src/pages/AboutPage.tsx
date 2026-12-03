import React from 'react';
import { WhoWeAreHero } from '../components/WhoWeAreHero';
import { FounderSection } from '../components/FounderSection';
import { OperatingModelSection } from '../components/OperatingModelSection';
import { WhyMalawiSadcSection } from '../components/WhyMalawiSadcSection';
import { MissionVisionValuesSection } from '../components/MissionVisionValuesSection';
import { WhoWeAreCTASection } from '../components/WhoWeAreCTASection';
import { BigImageSection } from '../components/site/BigImageSection';
import { Reveal } from '../motion';
import './about.css';

interface AboutPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ theme, onRequestBriefing }) => {
  return (
    <div className="about-page">
      <Reveal variant="fade"><BigImageSection theme={theme} src="/assets/images/who_we_are_hero_1793818055715.avif" alt="LightSpeed corporate identity" caption="ASPIRE. ACT. ACHIEVE." cinematic /></Reveal>
      <Reveal><WhoWeAreHero theme={theme} /></Reveal>
      <Reveal><FounderSection theme={theme} /></Reveal>
      <Reveal><OperatingModelSection theme={theme} /></Reveal>
      <Reveal><WhyMalawiSadcSection theme={theme} /></Reveal>
      <Reveal><MissionVisionValuesSection theme={theme} /></Reveal>
      <Reveal><WhoWeAreCTASection theme={theme} /></Reveal>
    </div>
  );
};

export default AboutPage;
