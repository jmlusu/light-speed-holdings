import React from 'react';
import { WhoWeAreHero } from '../components/WhoWeAreHero';
import { FounderSection } from '../components/FounderSection';
import { OperatingModelSection } from '../components/OperatingModelSection';
import { WhyMalawiSadcSection } from '../components/WhyMalawiSadcSection';
import { MissionVisionValuesSection } from '../components/MissionVisionValuesSection';
import { WhoWeAreCTASection } from '../components/WhoWeAreCTASection';

interface AboutPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ theme, onRequestBriefing }) => {
  return (
    <>
      <WhoWeAreHero theme={theme} />

      <FounderSection theme={theme} />

      <OperatingModelSection theme={theme} />

      <WhyMalawiSadcSection theme={theme} />

      <MissionVisionValuesSection theme={theme} />

      <WhoWeAreCTASection theme={theme} />
    </>
  );
};

export default AboutPage;
