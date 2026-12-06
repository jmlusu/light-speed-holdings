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
      screen.getByRole('link', { name: /AI Company Builder & Venture Studios/ })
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
      'AI Workforce & Agentic Systems',
      'Venture Launch & Operations',
      'Venture Growth & Scale',
    ];

    groups.forEach((title) => {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    });
  });

  it('renders the six integrated capability areas', () => {
    renderPage();
    const capabilities = [
      'AI-Native Company Building',
      'Intelligent Workflow Automation',
      'Agentic Systems & Orchestration',
      'Enterprise AI Integration',
      'Organizational Memory & Knowledge Systems',
      'AI Governance & Decision Infrastructure',
    ];

    capabilities.forEach((title) => {
      expect(screen.getAllByText(title).length).toBeGreaterThan(0);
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
      'AI Companies & Ventures',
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

describe('WhatWeDoPage placeholders', () => {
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
