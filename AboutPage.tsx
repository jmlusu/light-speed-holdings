import React from 'react';
import { WhoWeAreHero } from '../components/WhoWeAreHero';
import { OurStorySection } from '../components/OurStorySection';
import { WhatDefinesSection } from '../components/WhatDefinesSection';
import { WhatWeBuildSection } from '../components/WhatWeBuildSection';
import { FounderSection } from '../components/FounderSection';
import { ConsultingDisciplineSection } from '../components/ConsultingDisciplineSection';
import { OperatingModelSection } from '../components/OperatingModelSection';
import { WhyMalawiSadcSection } from '../components/WhyMalawiSadcSection';
import { PhilosophySection } from '../components/PhilosophySection';
import { PharosSection } from '../components/PharosSection';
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
 * /about — corporate identity and leadership.
 *
 * A coherent institutional narrative: what LightSpeed Holdings is, why it exists,
 * how it operates, what it builds, and who leads it. The company story leads; the
 * founder reinforces the institution.
 *
 * Evidence discipline: company facts come from `data/shipped/company.ts` and the
 * company registry; founder facts come from `data/shipped/founder.ts` (CEO-confirmed
 * source of record). "AI executes. Humans decide." is rendered from the canonical
 * statement, never retyped. No client deployments or outcomes are claimed.
 */
export const AboutPage: React.FC<AboutPageProps> = ({ theme }) => {
  return (
    <div className="about-page">
      <Reveal variant="fade">
        <BigImageSection
          theme={theme}
          src="/assets/images/who_we_are_hero_1793818055715.avif"
          alt="Cinematic landscape at golden hour — decorative imagery representing scale and direction"
          caption="ASPIRE. ACT. ACHIEVE."
          cinematic
        />
      </Reveal>
      <Reveal>
        <WhoWeAreHero theme={theme} />
      </Reveal>
      <Reveal>
        <OurStorySection theme={theme} />
      </Reveal>
      <Reveal>
        <WhatDefinesSection theme={theme} />
      </Reveal>
      <Reveal>
        <WhatWeBuildSection theme={theme} />
      </Reveal>
      <Reveal>
        <OperatingModelSection theme={theme} />
      </Reveal>
      <Reveal>
        <PhilosophySection theme={theme} />
      </Reveal>
      <Reveal>
        <FounderSection theme={theme} />
      </Reveal>
      <Reveal>
        <ConsultingDisciplineSection theme={theme} />
      </Reveal>
      <Reveal>
        <PharosSection theme={theme} />
      </Reveal>
      <Reveal>
        <WhyMalawiSadcSection theme={theme} />
      </Reveal>
      <Reveal>
        <MissionVisionValuesSection theme={theme} />
      </Reveal>
      <Reveal>
        <WhoWeAreCTASection theme={theme} />
      </Reveal>
    </div>
  );
};

export default AboutPage;
