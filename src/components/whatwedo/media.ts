import type { PlacedImage } from './PlacedMedia';

import whatWeBuildHero from '../../assets/images/what-we-build-hero.webp';
import aiCompanyBuilder from '../../assets/images/ai-company-builder.webp';
import aiVentureStudio from '../../assets/images/ai-venture-studio.webp';
import aiNativeBusinessArchitecture from '../../assets/images/ai-native-business-architecture.webp';
import aiProductsPlatforms from '../../assets/images/ai-products-platforms.webp';
import aiAgentWorkforce from '../../assets/images/ai-agent-workforce.webp';
import intelligentEnterpriseSystems from '../../assets/images/intelligent-enterprise-systems.webp';
import aiTransformation from '../../assets/images/ai-transformation.webp';
import beforeAfterOperations from '../../assets/images/before-after-operations.webp';
import useCaseAiCompany from '../../assets/images/usecase-ai-company.webp';
import useCaseAiSaas from '../../assets/images/usecase-ai-saas.webp';
import useCaseAiWorkforce from '../../assets/images/usecase-ai-workforce.webp';
import useCaseEnterpriseAutomation from '../../assets/images/usecase-enterprise-automation.webp';
import useCaseDataIntelligence from '../../assets/images/usecase-data-intelligence.webp';
import useCaseDataDecisionIntelligence from '../../assets/images/usecase_data_decision_intelligence.webp';
import useCaseIntelligentBusinessOperations from '../../assets/images/usecase_intelligent_business_operations.webp';
import useCaseAiAgentsWorkflows from '../../assets/images/usecase_ai_agents_workflows.webp';
import useCaseAiStrategyTransformation from '../../assets/images/usecase_ai_strategy_transformation.webp';
import useCaseAiSaas1 from '../../assets/images/usecase-ai-saas1.webp';
import deliveryLifecycle from '../../assets/images/delivery-lifecycle.webp';

/**
 * Approved What We Do imagery.
 *
 * These are AI-generated, non-person illustrations supplied for this page.
 * Intrinsic dimensions are recorded here so the rendered frame reserves the
 * correct space before the asset loads. To replace an asset, swap the import
 * and update the alt text and dimensions; no layout restructuring is required.
 *
 * Provenance note: the source files carry no embedded vendor/model/prompt
 * metadata, so provenance cannot be recorded from the repository alone.
 */
export const WHATWEDO_IMAGES = {
  hero: {
    src: whatWeBuildHero,
    alt: 'AI-native company campus at dusk, with strategy, data, product and agent systems connected across the enterprise.',
    width: 1916,
    height: 821,
  },
  companyBuilder: {
    src: aiCompanyBuilder,
    alt: 'An AI-native company under construction, with strategy, product, agent workforce and operating infrastructure connected as one system.',
    width: 1672,
    height: 941,
  },
  ventureStudio: {
    src: aiVentureStudio,
    alt: 'An AI venture studio gallery showing venture concepts moving from idea to product, data and launch.',
    width: 1672,
    height: 941,
  },
  aiCompaniesVentures: {
    src: aiNativeBusinessArchitecture,
    alt: 'AI-native business architecture connecting strategy, data, product and operations for a new venture.',
    width: 1200,
    height: 896,
  },
  aiProductsPlatforms: {
    src: aiProductsPlatforms,
    alt: 'AI-powered product interfaces and platform dashboards arranged as a working software product.',
    width: 1200,
    height: 896,
  },
  aiAgentWorkforce: {
    src: aiAgentWorkforce,
    alt: 'Specialised AI agents connected around a central orchestration hub.',
    width: 1200,
    height: 896,
  },
  intelligentEnterpriseSystems: {
    src: intelligentEnterpriseSystems,
    alt: 'Enterprise data and intelligence systems connected through a central integration layer.',
    width: 1200,
    height: 896,
  },
  aiTransformation: {
    src: aiTransformation,
    alt: 'A city-scale digital infrastructure representing an organisation moving to an AI-native operating model.',
    width: 1376,
    height: 768,
  },
  beforeAfterOperations: {
    src: beforeAfterOperations,
    alt: 'Split view of traditional office operations on the left and AI-enabled, connected operations on the right.',
    width: 1584,
    height: 672,
  },
  useCaseAiCompany: {
    src: useCaseAiCompany,
    alt: 'AI-native company headquarters with digital infrastructure connecting its operations.',
    width: 1376,
    height: 768,
  },
  useCaseAiSaas: {
    src: useCaseAiSaas,
    alt: 'AI-powered SaaS dashboards and workflow screens.',
    width: 1376,
    height: 768,
  },
  useCaseAiWorkforce: {
    src: useCaseAiWorkforce,
    alt: 'Connected AI agent workforce distributed across business functions.',
    width: 1376,
    height: 768,
  },
  useCaseEnterpriseAutomation: {
    src: useCaseEnterpriseAutomation,
    alt: 'Automated enterprise workflow connecting systems and approval paths.',
    width: 1376,
    height: 768,
  },
  useCaseDataIntelligence: {
    src: useCaseDataIntelligence,
    alt: 'Intelligent data platform connecting data flows, analytics and decision systems.',
    width: 1376,
    height: 768,
  },
  deliveryLifecycle: {
    src: deliveryLifecycle,
    alt: 'Six-stage delivery lifecycle from discovery and architecture through build, integration, deployment and continuous evolution.',
    width: 1584,
    height: 672,
  },
  useCaseDataDecisionIntelligence: {
    src: useCaseDataDecisionIntelligence,
    alt: 'An AI-powered decision-support system: enterprise knowledge, retrieved evidence and human authority in one interface.',
    width: 1152,
    height: 928,
    ratio: '1152 / 928',
  },
  useCaseIntelligentBusinessOperations: {
    src: useCaseIntelligentBusinessOperations,
    alt: 'An organisation redesigning its operating model: roles, processes, governance and technology moving toward AI-native operations.',
    width: 1152,
    height: 928,
    ratio: '1152 / 928',
  },
  useCaseAiAgentsWorkflows: {
    src: useCaseAiAgentsWorkflows,
    alt: 'A multi-agent business process: specialised agent roles, task graphs, shared memory and escalation paths.',
    width: 1152,
    height: 928,
    ratio: '1152 / 928',
  },
  useCaseAiStrategyTransformation: {
    src: useCaseAiStrategyTransformation,
    alt: 'A strategy and architecture deliverable: a target operating model, technology blueprint and governance framework laid out as an executive reference.',
    width: 1152,
    height: 928,
    ratio: '1152 / 928',
  },
  useCaseAiSaas1: {
    src: useCaseAiSaas1,
    alt: 'Intelligent operations in practice: automated processes, agentic workflows and connected systems supporting live service delivery.',
    width: 1376,
    height: 768,
    ratio: '1376 / 768',
  },
} satisfies Record<string, PlacedImage>;

export type WhatWeDoImageKey = keyof typeof WHATWEDO_IMAGES;
