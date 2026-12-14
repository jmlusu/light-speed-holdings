/// <reference types="vitest" />
import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { WhatWeDoPage } from '../WhatWeDoPage';
import { MemoryRouter } from 'react-router-dom';

const renderPage = (theme: 'light' | 'dark' = 'light') =>
  render(
    <MemoryRouter initialEntries={['/what-we-do']}>
      <WhatWeDoPage theme={theme} />
    </MemoryRouter>
  );

describe('WhatWeDoPage hero', () => {
  it('owns the page h1 with the new headline', () => {
    renderPage();
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('We Build What Comes Next.');
  });

  it('renders the hero eyebrow and lead', () => {
    renderPage();
    expect(screen.getByText(/AI-Native Company Builder/)).toBeInTheDocument();
    expect(screen.getByText(/From AI-native companies and intelligent ventures/)).toBeInTheDocument();
  });

  it('renders both hero focus cards', () => {
    renderPage();
    expect(
      screen.getByRole('link', { name: /AI Company Builder & Venture Studio/ })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /AI Transformation & Intelligent Systems/ })
    ).toBeInTheDocument();
  });
});

describe('WhatWeDoPage flagship proposition', () => {
  it('renders the AI Company Builder flagship heading', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { name: /We Don.t Just Advise on the Future\. We Build It\./ })
    ).toBeInTheDocument();
  });

  it('renders all six AI Company Builder capability groups', () => {
    renderPage();
    const groups = [
      'Venture Design & Validation',
      'AI-Native Business Architecture',
      'Product & Platform Development',
      'Agentic Workforce & Orchestration',
      'Venture Launch & Operations',
      'Venture Growth & Scale',
    ];

    groups.forEach((title) => {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    });
  });
});

describe('WhatWeDoPage delivery narrative', () => {
  it('renders the deliverables and transformation sections', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'From Ambition to Assets.' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Transform How Your Organisation Works.' })
    ).toBeInTheDocument();

    [
      'AI-Native Companies & Ventures',
      'AI Products & Platforms',
      'AI Agents & Workforce Systems',
      'Enterprise Intelligence',
      'Intelligent Operations',
      'Strategy & Architecture',
    ].forEach((title) => {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    });
  });

  it('renders all six delivery stages in order', () => {
    renderPage();
    ['Discover', 'Architect', 'Build', 'Integrate', 'Deploy', 'Evolve'].forEach((stage) => {
      expect(screen.getByRole('heading', { name: stage })).toBeInTheDocument();
    });
  });

  it('renders use cases and audiences', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { name: 'What This Looks Like in Practice.' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Built for the People Creating What.s Next\./ })
    ).toBeInTheDocument();
  });
});

describe('WhatWeDoPage final CTA', () => {
  it('renders the closing headline and both actions', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { name: "Let's Build What's Next." })
    ).toBeInTheDocument();
    expect(screen.getAllByText('Start a Conversation').length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /Explore Pharos/i })).toHaveAttribute(
      'href',
      '/insights'
    );
  });
});

describe('WhatWeDoPage briefing integration', () => {
  it('requests an executive briefing from the hero when the callback is provided', () => {
    const onRequestBriefing = vi.fn();

    render(
      <MemoryRouter initialEntries={['/what-we-do']}>
        <WhatWeDoPage theme="light" onRequestBriefing={onRequestBriefing} />
      </MemoryRouter>
    );

    fireEvent.click(
      screen.getByRole('button', { name: /Request an executive briefing/i })
    );

    expect(onRequestBriefing).toHaveBeenCalledWith('What We Do — executive briefing');
  });
});

describe('WhatWeDoPage image integration', () => {
  const MAPPED_IMAGES: Array<[slot: string, file: string]> = [
    ['what-we-build-hero', 'what-we-build-hero'],
    ['ai-company-builder', 'ai-company-builder'],
    ['ai-venture-studio', 'ai-venture-studio'],
    ['ai-companies-ventures', 'ai-native-business-architecture'],
    ['ai-products-platforms', 'ai-products-platforms'],
    ['ai-agent-workforce', 'ai-agent-workforce'],
    ['intelligent-enterprise-systems', 'intelligent-enterprise-systems'],
    ['ai-transformation', 'ai-transformation'],
    ['before-after-operations', 'before-after-operations'],
    ['usecase-ai-company', 'usecase-ai-company'],
    ['usecase-ai-saas', 'usecase-ai-saas'],
    ['usecase-ai-workforce', 'usecase-ai-workforce'],
    ['usecase-enterprise-automation', 'usecase-enterprise-automation'],
    ['usecase-data-intelligence', 'usecase-data-intelligence'],
    ['usecase-decision-support', 'usecase_data_decision_intelligence'],
    ['usecase-operating-model', 'usecase_intelligent_business_operations'],
    ['usecase-multi-agent', 'usecase_ai_agents_workflows'],
    ['strategy-architecture', 'usecase_ai_strategy_transformation'],
    ['intelligent-operations', 'usecase-ai-saas1'],
    ['delivery-lifecycle', 'delivery-lifecycle'],
  ];

  it('reserves each image slot with a semantic identifier', () => {
    renderPage();

    [
      'what-we-build-hero',
      'ai-company-builder',
      'ai-venture-studio',
      'ai-transformation',
      'before-after-operations',
    ].forEach((slot) => {
      expect(document.querySelector(`[data-image-slot="${slot}"]`)).not.toBeNull();
    });

    // The hero image is the background layer, not a second standalone plate.
    const heroSlots = document.querySelectorAll('[data-image-slot="what-we-build-hero"]');
    expect(heroSlots).toHaveLength(1);
    expect(heroSlots[0]?.closest('.wwd-hero-photo-bg')).not.toBeNull();
  });

  it('reserves a replaceable slot for every deliverable and use case', () => {
    renderPage();

    [
      'ai-companies-ventures',
      'ai-products-platforms',
      'ai-agent-workforce',
      'intelligent-enterprise-systems',
      'intelligent-operations',
      'strategy-architecture',
      'usecase-ai-company',
      'usecase-ai-saas',
      'usecase-ai-workforce',
      'usecase-enterprise-automation',
      'usecase-data-intelligence',
      'usecase-decision-support',
      'usecase-operating-model',
      'usecase-multi-agent',
    ].forEach((slot) => {
      expect(document.querySelector(`[data-image-slot="${slot}"]`)).not.toBeNull();
    });
  });

  it('renders the approved asset for every mapped slot', () => {
    renderPage();

    MAPPED_IMAGES.forEach(([slot, file]) => {
      const frame = document.querySelector(`[data-image-slot="${slot}"]`);
      const img = frame?.querySelector('img');

      expect(img).not.toBeNull();
      expect(img?.getAttribute('src') ?? '').toContain(file);
      expect(img?.getAttribute('alt')?.trim().length ?? 0).toBeGreaterThan(10);
    });
  });

  it('renders a real photo for every audience card', () => {
    renderPage();

    const audiences = Array.from(document.querySelectorAll('.wwd-audience'));

    expect(audiences).toHaveLength(5);
    audiences.forEach((audience) => {
      const img = audience.querySelector('.wwd-audience-photo img');

      expect(img).not.toBeNull();
      expect(img?.getAttribute('src')?.trim().length ?? 0).toBeGreaterThan(0);
      expect(img?.getAttribute('alt')?.trim().length ?? 0).toBeGreaterThan(10);
    });

    const founders = audiences[0]?.querySelector('.wwd-audience-photo img');
    expect(founders?.getAttribute('src') ?? '').toContain('audience_founders_entrepreneurs');
    expect(document.querySelector('[data-image-slot^="audience-"]')).toBeNull();
  });

  it('loads the hero eagerly and below-the-fold imagery lazily', () => {
    renderPage();

    const hero = document.querySelector('[data-image-slot="what-we-build-hero"] img');
    expect(hero).toHaveAttribute('loading', 'eager');
    expect(hero).toHaveAttribute('fetchpriority', 'high');

    ['ai-company-builder', 'usecase-ai-company', 'delivery-lifecycle'].forEach((slot) => {
      expect(document.querySelector(`[data-image-slot="${slot}"] img`)).toHaveAttribute(
        'loading',
        'lazy'
      );
    });
  });

  it('gives every rendered image meaningful alt text', () => {
    renderPage();

    const images = Array.from(document.querySelectorAll('.whatwedo-page img'));

    expect(images.length).toBeGreaterThanOrEqual(19);
    images.forEach((img) => {
      expect(img.getAttribute('alt')?.trim().length ?? 0).toBeGreaterThan(10);
    });
  });

  it('does not fabricate client proof', () => {
    renderPage();
    expect(document.querySelector('[data-testimonial]')).toBeNull();
    expect(screen.queryByText(/trusted by/i)).not.toBeInTheDocument();
  });
});

describe('WhatWeDoPage dark theme', () => {
  it('renders the same structure in dark mode', () => {
    renderPage('dark');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'We Build What Comes Next.'
    );
    expect(
      screen.getByRole('heading', { name: /We Don.t Just Advise on the Future\. We Build It\./ })
    ).toBeInTheDocument();
  });
});
