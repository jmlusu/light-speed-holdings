import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';

import { OperatingModelOverview } from '../components/whatwedo/OperatingModelOverview';
import { BigImageSection } from '../components/site/BigImageSection';
import { ImageCarousel } from '../components/site/ImageCarousel';
import { SixCapabilitiesSection } from '../components/whatwedo/SixCapabilitiesSection';
import { IntegratedCapabilityMap } from '../components/whatwedo/IntegratedCapabilityMap';
import { DeliveryLifecycleSection } from '../components/whatwedo/DeliveryLifecycleSection';
import { BeforeAfterWorkflow } from '../components/BeforeAfterWorkflow';
import { DistinctCTA } from '../components/DistinctCTA';
import { Reveal } from '../motion';
import './whatwedo.css';


interface WhatWeDoPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing?: (summary?: string) => void;
}

export const WhatWeDoPage: React.FC<WhatWeDoPageProps> = ({ theme, onRequestBriefing }) => {
  const isLight = theme === 'light';

  return (
    <div className={`whatwedo-page min-h-screen ${isLight ? 'bg-[#F7F8F9] text-ls-navy' : 'bg-[#0A0D14] text-white'}`}>
      <main id="main-content" className="relative z-10 w-full">
        <Reveal variant="fade">

        {/* 0. CINEMATIC HERO (operating model) */}
        <BigImageSection
          theme={theme}
          src="/assets/images/whatwedo_hero_operating_model_1793817011694.avif"
          alt="LightSpeed operating model"
          caption="From intent to execution — one governed operating model."
          cinematic
        />

        {/* 2. OPERATING MODEL OVERVIEW (HAOMTGV) */}
        <OperatingModelOverview theme={theme} />
        <BigImageSection
          theme={theme}
          src="/assets/aistudio/Modern_Villa_Overlooking_a_Mountain_Valley_68700962.png"
          alt="Integrated capability map and operating model"
          caption="From intent to execution — one governed operating model."
          cinematic
        />
        <div className="section-divider-navy" />

        {/* 3. SIX CAPABILITY AREAS */}
        <SixCapabilitiesSection theme={theme} />
        <BigImageSection
          theme={theme}
          src="/assets/images/capability_map_backdrop_1793817166507.avif"
          alt="Capability map backdrop"
          caption="Six capabilities, one operating model."
          cinematic
        />
        <div className="section-divider-cyan" />

        {/* WORKFLOW COLLAPSING ARCHITECTURE (BEFORE / AFTER WORKFLOW) */}
        <BeforeAfterWorkflow theme={theme} />
        <div className="section-divider-navy" />

        {/* 4. INTEGRATED CAPABILITY MAP */}
        <IntegratedCapabilityMap theme={theme} />
        <div className="section-divider-navy" />

        <BigImageSection
          theme={theme}
          src="/assets/images/delivery_lifecycle_pathway_1793817179910.avif"
          alt="Delivery lifecycle pathway"
          caption="From brief to deliverable — a single governed path."
          cinematic
        />

        {/* 5. DELIVERY APPROACH */}
        <DeliveryLifecycleSection theme={theme} />
        <div className="section-divider-cyan" />

        <ImageCarousel
          theme={theme}
          images={[
            { src: '/assets/images/audience_business_leaders_1793515174408.avif', alt: 'Business leaders', caption: 'For business leaders.' },
            { src: '/assets/images/audience_partners_1793515174751.avif', alt: 'Partners', caption: 'For partners.' },
            { src: '/assets/images/audience_researchers_1793515174898.avif', alt: 'Researchers', caption: 'For researchers.' },
            { src: '/assets/images/audience_policy_makers_1793515176396.avif', alt: 'Policy makers', caption: 'For policy makers.' },
          ]}
        />

        {/* 6. ENGAGEMENT CTA */}
        <DistinctCTA
          theme={theme}
          title="Ready to Transform Your Operating Model?"
          subtitle="Speak with LightSpeed to assess workflow readiness and design a governed HAOMTGV architecture for your organisation."
          primaryActionText="Contact Us"
          primaryActionHref="/contact"
          secondaryActionText="EXPLORE PHAROS"
          secondaryActionHref="/insights"
          editorial
        />


        </Reveal>
      </main>
    </div>
  );
};

export default WhatWeDoPage;
