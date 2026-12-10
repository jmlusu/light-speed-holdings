import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import { HaomtgvPage } from '../../pages/HAOMTGVPage';

/**
 * HAOMTGV framework page contract.
 *
 * The page is an eight-section editorial narrative: hero, design principle,
 * seven dimensions, integrated system, governance (with the retained
 * walkthrough), closed-loop execution, enterprise application, closing.
 * These assertions cover semantic structure, canonical order, and links —
 * not decorative class tokens.
 */

const mockOnRequestBriefing = vi.fn();

const renderPage = (theme: 'light' | 'dark' = 'dark') =>
  render(
    <MemoryRouter>
      <HaomtgvPage theme={theme} onRequestBriefing={mockOnRequestBriefing} />
    </MemoryRouter>,
  );

const section = (id: string) => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`missing section #${id}`);
  return el;
};

describe('HaomtgvPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the hero eyebrow and headline', () => {
    renderPage('dark');
    expect(screen.getByText('LIGHTSPEED OPERATING ARCHITECTURE')).toBeInTheDocument();
    const h1 = screen.getByRole('heading', { level: 1 });
    expect(h1).toHaveAttribute('id', 'haomtgv-title');
    expect(h1).toHaveTextContent('The Architecture Behind AI-Native Companies.');
  });

  it('renders the supporting headline and brand tagline', () => {
    renderPage('dark');
    expect(
      screen.getByText('Human Authority. Governed Agents. Measured Value.'),
    ).toBeInTheDocument();
    expect(screen.getByText('ASPIRE. ACT. ACHIEVE.')).toBeInTheDocument();
  });

  it('renders a three-segment brand bar in the hero', () => {
    renderPage('light');
    const bars = document.querySelectorAll('.hgv-brandbar');
    expect(bars).toHaveLength(1);
    expect(bars[0].querySelectorAll('span')).toHaveLength(3);
  });

  it('renders the hero action link and briefing button', () => {
    renderPage('dark');
    const hero = screen.getByRole('heading', { level: 1 }).closest('section') as HTMLElement;
    expect(within(hero).getByRole('link', { name: /Explore the Architecture/i })).toHaveAttribute(
      'href',
      '#dimensions',
    );
    expect(
      within(hero).getByRole('button', { name: /Request an Architecture Briefing/i }),
    ).toBeInTheDocument();
  });

  it('requests an architecture briefing from the hero CTA', () => {
    renderPage('dark');
    const hero = screen.getByRole('heading', { level: 1 }).closest('section') as HTMLElement;
    fireEvent.click(
      within(hero).getByRole('button', { name: /Request an Architecture Briefing/i }),
    );
    expect(mockOnRequestBriefing).toHaveBeenCalledTimes(1);
    expect(mockOnRequestBriefing).toHaveBeenCalledWith(
      expect.stringContaining('HAOMTGV Operating Architecture Briefing'),
    );
  });

  it('renders the dimension rail as navigation in canonical order', () => {
    renderPage('dark');
    const rail = screen.getByRole('navigation', { name: /HAOMTGV dimensions/i });
    const links = within(rail).getAllByRole('link');
    expect(links).toHaveLength(7);
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#dim-h',
      '#dim-a',
      '#dim-o',
      '#dim-m',
      '#dim-t',
      '#dim-g',
      '#dim-v',
    ]);
  });

  it('renders the architectural thesis section', () => {
    renderPage('dark');
    expect(screen.getByText('THE DESIGN PRINCIPLE')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'AI Executes. Humans Decide.' }),
    ).toBeInTheDocument();
    const thesis = section('thesis');
    expect(within(thesis).getByRole('heading', { name: 'HUMAN AUTHORITY' })).toBeInTheDocument();
    expect(within(thesis).getByRole('heading', { name: 'GOVERNED EXECUTION' })).toBeInTheDocument();
    expect(within(thesis).getByRole('heading', { name: 'MEASURABLE VALUE' })).toBeInTheDocument();
  });

  it('renders seven dimension panels with ids in canonical order', () => {
    renderPage('light');
    expect(screen.getByText('THE HAOMTGV FRAMEWORK')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Seven Dimensions. One Operating Architecture.' }),
    ).toBeInTheDocument();

    const dimensions = section('dimensions');
    const panels = Array.from(dimensions.querySelectorAll('.hgv-dim'));
    expect(panels.map((panel) => panel.id)).toEqual([
      'dim-h',
      'dim-a',
      'dim-o',
      'dim-m',
      'dim-t',
      'dim-g',
      'dim-v',
    ]);
    expect(panels.map((panel) => panel.querySelector('h3')?.textContent)).toEqual([
      'Human',
      'Agents',
      'Orchestration',
      'Memory',
      'Tools',
      'Governance',
      'Value',
    ]);
    expect(within(dimensions).getByText(/Agents propose; humans decide what ships/)).toBeInTheDocument();
  });

  it('renders the integrated system section with all seven roles', () => {
    renderPage('dark');
    expect(screen.getByText('SYSTEM ARCHITECTURE')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'An Integrated System. Not Seven Isolated Components.',
      }),
    ).toBeInTheDocument();
    const system = section('system');
    expect(within(system).getAllByRole('listitem')).toHaveLength(7);
  });

  it('renders the five-tier governance section with the live walkthrough', () => {
    renderPage('dark');
    expect(screen.getByText('HUMAN ACCOUNTABILITY')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Autonomy Without Losing Control.' }),
    ).toBeInTheDocument();

    const governance = section('governance');
    expect(within(governance).getByText('Five-tier approval state machine')).toBeInTheDocument();
    expect(
      within(governance).getByText('Canonical seven-tool boundary'),
    ).toBeInTheDocument();
    expect(within(governance).getByRole('region', { name: /one worked example/i })).toBeInTheDocument();
  });

  it('renders the closed-loop execution section with the seven-stage model', () => {
    renderPage('light');
    expect(screen.getByText('CLOSED-LOOP EXECUTION')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'From Human Intent to Measurable Outcomes.',
      }),
    ).toBeInTheDocument();
    const execution = section('execution');
    expect(within(execution).getAllByRole('listitem')).toHaveLength(7);
  });

  it('renders the enterprise capabilities and existing page links', () => {
    renderPage('dark');
    expect(screen.getByText('DESIGNED FOR REAL OPERATIONS')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'An Architecture Built for Enterprise Execution.' }),
    ).toBeInTheDocument();

    const enterprise = section('enterprise');
    expect(within(enterprise).getAllByRole('listitem')).toHaveLength(8);
    expect(within(enterprise).getByRole('link', { name: /What We Do/i })).toHaveAttribute(
      'href',
      '/what-we-do',
    );
    expect(within(enterprise).getByRole('link', { name: /Pharos/i })).toHaveAttribute(
      'href',
      '/pharos',
    );
  });

  it('renders the closing section with both actions', () => {
    renderPage('dark');
    expect(screen.getByText('THE FUTURE OF ENTERPRISE EXECUTION')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Build Intelligence Into the Way Your Organisation Works.',
      }),
    ).toBeInTheDocument();

    const closing = screen
      .getByRole('heading', {
        level: 2,
        name: 'Build Intelligence Into the Way Your Organisation Works.',
      })
      .closest('section');
    expect(closing).not.toBeNull();
    expect(
      within(closing as HTMLElement).getByRole('button', {
        name: /Request an Architecture Briefing/i,
      }),
    ).toBeInTheDocument();
    expect(
      within(closing as HTMLElement).getByRole('link', { name: /Explore What We Do/i }),
    ).toHaveAttribute('href', '/what-we-do');
  });

  it('applies the theme to the page wrapper', () => {
    const { container } = renderPage('light');
    const page = container.querySelector('.haomtgv-page');
    expect(page).toHaveAttribute('data-theme', 'light');
  });
});
