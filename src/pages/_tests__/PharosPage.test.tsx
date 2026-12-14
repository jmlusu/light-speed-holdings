/// <reference types="vitest" />
import { render, screen, within, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PharosPage } from '../PharosPage';
import { PHAROS_FEATURED_WHITEPAPERS } from '../../data/pharos/pharosContent';
import { insightArticles } from '../../data/insights';

const renderPage = (theme: 'light' | 'dark' = 'light') =>
  render(
    <MemoryRouter initialEntries={['/pharos']}>
      <PharosPage theme={theme} />
    </MemoryRouter>
  );

describe('PharosPage', () => {
  it('owns the page h1 with the Pharos positioning statement', () => {
    renderPage();
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Intelligence.');
    expect(heading).toHaveTextContent('Perspective.');
    expect(heading).toHaveTextContent('Foresight.');
  });

  it('applies the active theme to the page root', () => {
    const { container, unmount } = renderPage('light');
    expect(container.querySelector('.pharos-page')).toHaveAttribute('data-theme', 'light');
    unmount();

    const dark = renderPage('dark');
    expect(dark.container.querySelector('.pharos-page')).toHaveAttribute('data-theme', 'dark');
  });

  it('renders every editorial section heading', () => {
    renderPage();
    const headings = [
      'The lead analysis',
      'Four ways into the work',
      'The architecture beneath the argument',
      'Frameworks built from practice',
      'Long-form work, in preparation',
      'Published analysis',
      'Follow a theme',
      'The Pharos perspective',
      'Read with intent.',
    ];

    headings.forEach((name) => {
      expect(screen.getByRole('heading', { name: new RegExp(name.replace('.', '\\.')) })).toBeInTheDocument();
    });
  });

  it('renders every published article and links each to a published slug', () => {
    renderPage();
    const knownSlugs = new Set(insightArticles.map((article) => article.slug));

    const articleLinks = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href')?.startsWith('/insights/'));

    const articleSlugs = articleLinks.map((link) => link.getAttribute('href')!.split('/').pop()!);
    const articleSlugSet = new Set(articleSlugs);

    expect(articleSlugSet.size).toBe(insightArticles.length);
    articleSlugSet.forEach((slug) => expect(knownSlugs.has(slug)).toBe(true));
  });

  it('renders published whitepapers and opens the on-page reader', () => {
    renderPage();

    expect(
      screen.getByRole('heading', { level: 4, name: /Agentic Enterprise Architecture & Governance v1\.1/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 4, name: /Self-Service Market Intelligence/i }),
    ).toBeInTheDocument();

    const readButtons = screen.getAllByRole('button', { name: /read whitepaper/i });
    expect(readButtons).toHaveLength(PHAROS_FEATURED_WHITEPAPERS.length);

    fireEvent.click(readButtons[0]);
    expect(
      screen.getByRole('heading', { level: 2, name: /Agentic Enterprise Architecture & Governance v1\.1/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /close reader/i }));
    expect(
      screen.queryByRole('heading', { level: 2, name: /Agentic Enterprise Architecture & Governance v1\.1/i }),
    ).not.toBeInTheDocument();
  });

  it('filters the article index by research pillar and resets', () => {
    renderPage();
    const latestRegion = () =>
      screen.getByRole('heading', { name: /Published analysis/ }).closest('.ph-band') as HTMLElement;

    const articleLinksInRegion = () =>
      within(latestRegion())
        .getAllByRole('link')
        .filter((link) => link.getAttribute('href')?.startsWith('/insights/'));

    const category = 'AI Governance';
    const expectedCount = insightArticles.filter(
      (article) => article.topic === category || article.category === category,
    ).length;
    expect(expectedCount).toBeGreaterThan(0);
    expect(expectedCount).toBeLessThan(insightArticles.length);

    expect(articleLinksInRegion()).toHaveLength(insightArticles.length);

    fireEvent.click(screen.getByRole('button', { name: category }));
    expect(articleLinksInRegion()).toHaveLength(expectedCount);

    // Nothing outside the selected pillar remains; reset restores everything.
    fireEvent.click(screen.getByRole('button', { name: /all topics/i }));
    expect(articleLinksInRegion()).toHaveLength(insightArticles.length);
  });

  it('does not link to the retired /pharos/framework or /pharos/partner paths', () => {
    const { container } = renderPage();
    const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(hrefs).not.toContain('/pharos/framework');
    expect(hrefs).not.toContain('/pharos/partner');
  });

  it('labels forthcoming frameworks and publications instead of linking them', () => {
    renderPage();
    expect(screen.getAllByText('Forthcoming')).toHaveLength(8);
    expect(screen.getAllByText('Not yet published')).toHaveLength(3);
  });

  it('reserves image slots for forthcoming publication covers and all integrated assets', () => {
    const { container } = renderPage();
    const slots = container.querySelectorAll('[data-image-slot]');
    // 17 specified assets + existing pharos assets integrated into the page
    // Total: 3 forthcoming publication slots + 12 additional integrated asset slots
    // (2 research images + 4 four_ways images + 1 lead analysis + 1 research-to-delivery + 1 haomtgv architecture + 1 frameworks practice + 3 long-form research + 1 closing perspective + 4 publication slots)
    expect(slots).toHaveLength(15);
    // Publication slots should still be present and match the expected pattern
  it('reserves image slots for forthcoming publication covers and the mandate hero', () => {
    const { container } = renderPage();
    const slots = container.querySelectorAll('[data-image-slot]');
    // 3 forthcoming publication slots + 1 mandate-hero slot
    expect(slots).toHaveLength(5);
    const publicationSlots = Array.from(slots).filter(
      (slot) => slot.getAttribute('data-image-slot')?.startsWith('pharos-publication-')
    );
    expect(publicationSlots).toHaveLength(3);
    publicationSlots.forEach((slot) => {
      expect(slot.getAttribute('data-image-slot')).toMatch(/^pharos-publication-/);
    });
    const heroSlot = Array.from(slots).find(
      (slot) => slot.getAttribute('data-image-slot') === 'mandate-hero'
    );
    expect(heroSlot).toBeInTheDocument();
  });

  it('renders all seven HAOMTGV dimensions and ten topics', () => {
    renderPage();
    const dimensions = ['H', 'A', 'O', 'M', 'T', 'G', 'V'];
    dimensions.forEach((letter) => {
      expect(screen.getByText(letter)).toBeInTheDocument();
    });

    const topicRegion = screen.getByRole('heading', { name: /Follow a theme/ }).closest('.ph-band');
    expect(topicRegion).not.toBeNull();
    expect(within(topicRegion as HTMLElement).getAllByRole('link')).toHaveLength(10);
  });
});
