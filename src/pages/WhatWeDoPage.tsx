import React from 'react';

import { WhatWeDoHero } from '../components/whatwedo/WhatWeDoHero';
import { CompanyBuilderSection } from '../components/whatwedo/CompanyBuilderSection';
import { DeliverablesSection } from '../components/whatwedo/DeliverablesSection';
import { TransformationSection } from '../components/whatwedo/TransformationSection';
import { SixCapabilitiesSection } from '../components/whatwedo/SixCapabilitiesSection';
import { DeliveryPathwaySection } from '../components/whatwedo/DeliveryPathwaySection';
import { UseCasePreviews } from '../components/whatwedo/UseCasePreviews';
import { AudienceSection } from '../components/whatwedo/AudienceSection';
import { DistinctCTA } from '../components/DistinctCTA';

import './whatwedo.css';

interface WhatWeDoPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing?: (summary?: string) => void;
}

/**
 * /what-we-do — the company presentation.
 *
 * The page leads with what LightSpeed builds, delivers and solves. The AI
 * Company Builder and AI Venture Studio proposition is the largest block;
 * the operating model appears later as the governance and execution layer.
 */
export const WhatWeDoPage: React.FC<WhatWeDoPageProps> = ({ theme, onRequestBriefing }) => (
  <div className="whatwedo-page" data-theme={theme}>
    <div className="wwd-main">
      <WhatWeDoHero theme={theme} onRequestBriefing={onRequestBriefing} />
      <CompanyBuilderSection theme={theme} />
      <DeliverablesSection theme={theme} />
      <TransformationSection theme={theme} />

      <div id="integrated-capabilities" className="wwd-anchor">
        <SixCapabilitiesSection theme={theme} />
      </div>

      <DeliveryPathwaySection theme={theme} />
      <UseCasePreviews theme={theme} />
      <AudienceSection theme={theme} />

      <DistinctCTA
        theme={theme}
        title="Let's Build What's Next."
        subtitle="Whether you're creating a new AI-native venture or transforming an established organisation, LightSpeed brings together the strategy, technology, and execution to make it happen."
        primaryActionText="Start a Conversation"
        primaryActionHref="/contact"
        secondaryActionText="Explore Pharos"
        secondaryActionHref="/insights"
        editorial
      />
    </div>
  </div>
);

export default WhatWeDoPage;
