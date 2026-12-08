/// <reference types="vitest" />
import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider, type RouteObject } from 'react-router-dom';
import { readFileSync } from 'node:fs';
import { SiteContext } from '../site-context';
import { SiteLayout } from '../components/SiteLayout';
import { LegacyRedirect } from '../components/site/LegacyRedirect';

vi.mock('../components/FloatingNav', () => ({ FloatingNav: () => <div /> }));
vi.mock('../components/ExecutiveBriefingModal', () => ({ ExecutiveBriefingModal: () => null }));
vi.mock('../components/BackToTop', () => ({ BackToTop: () => null }));

const contextValue = {
  theme: 'dark' as const,
  onToggleTheme: () => {},
  onRequestBriefing: () => {},
  isBriefingOpen: false,
  briefingSummary: '',
  closeBriefing: () => {},
};

function renderAt(path: string) {
  const routes: RouteObject[] = [{
    path: '/',
    element: <SiteLayout />,
    children: [
      { path: 'insights', element: <LegacyRedirect to="/pharos" label="Pharos" /> },
      { path: 'insights/:slug', element: <div data-testid="article">Article</div> },
      { path: 'pharos', element: <div data-testid="pharos-page">Pharos</div> },
      { path: '*', element: <div data-testid="not-found">Not found</div> },
    ],
  }];
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(
    <SiteContext.Provider value={contextValue}>
      <RouterProvider router={router} />
    </SiteContext.Provider>,
  );
  return { router };
}

describe('/insights merged into /pharos', () => {
  beforeEach(() => {
    cleanup();
    document.head.innerHTML = '';
    document.title = '';
  });

  it('/insights resolves in one hop to /pharos with a visible moved notice', () => {
    const { router } = renderAt('/insights');
    expect(router.state.location.pathname).toBe('/pharos');
    expect((router.state.location.state as { legacyFrom?: string }).legacyFrom).toBe('/insights');
    expect(screen.getByTestId('pharos-page')).toBeInTheDocument();
    const notice = screen.getByRole('status');
    expect(notice).toHaveTextContent('/insights');
    expect(notice).toHaveTextContent('Pharos');
    expect(notice).toHaveTextContent('/pharos');
  });

  it('does not break /insights/:slug article routes', () => {
    const { router } = renderAt('/insights/open-source-cost-architecture');
    expect(router.state.location.pathname).toBe('/insights/open-source-cost-architecture');
    expect(screen.getByTestId('article')).toBeInTheDocument();
    expect(screen.queryByRole('status')).toBeNull();
  });

  it('App.tsx wires path insights as a LegacyRedirect to /pharos; InsightsPage is retired', () => {
    const app = readFileSync('src/App.tsx', 'utf8');
    expect(app).toMatch(/path:\s*'insights',\s*element:\s*<LegacyRedirect\s+to="\/pharos"/);
    expect(app).not.toContain('InsightsPage');
    expect(app).not.toContain('<Navigate');
    // The slug route must remain registered.
    expect(app).toMatch(/path:\s*'insights\/:slug'/);
  });
});
