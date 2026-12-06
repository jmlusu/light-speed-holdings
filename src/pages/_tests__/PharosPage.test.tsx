/// <reference types="vitest" />
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { PharosPage } from '../PharosPage';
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

  it('renders the four existing articles and links each to a published slug', () => {
    renderPage();
    const knownSlugs = new Set(insightArticles.map((article) => article.slug));

    const articleLinks = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href')?.startsWith('/insights/'));

    const articleSlugs = articleLinks.map((link) => link.getAttribute('href')!.split('/').pop()!);

    expect(new Set(articleSlugs).size).toBe(4);
    articleSlugs.forEach((slug) => expect(knownSlugs.has(slug)).toBe(true));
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

  it('reserves an image slot for each forthcoming publication cover', () => {
    const { container } = renderPage();
    const slots = container.querySelectorAll('[data-image-slot]');
    expect(slots).toHaveLength(3);
    slots.forEach((slot) => {
      expect(slot.getAttribute('data-image-slot')).toMatch(/^pharos-publication-/);
    });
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
