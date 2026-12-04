import { describe, it, expect } from 'vitest';
import type { ReactElement } from 'react';
import { render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import { readFileSync } from 'node:fs';
import { PharosInsightsSection } from '../components/home/sections/PharosInsightsSection';
import { InsightsSection } from '../components/home/InsightsSection';

const renderSection = (theme: 'light' | 'dark'): ReturnType<typeof render> =>
  render(
    <MemoryRouter>
      <PharosInsightsSection theme={theme} />
    </MemoryRouter>,
  );

const renderInRouter = (ui: ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>);

describe('Pharos — Insights section', () => {
  it('states the intelligence-and-perspective positioning in the introduction', () => {
    renderSection('light');
    const region = screen.getByRole('region', { name: 'Understanding the forces shaping tomorrow.' });
    expect(within(region).getByText(/PHAROS \/ INTELLIGENCE & PERSPECTIVE/i)).toBeInTheDocument();
    expect(within(region).getByText(/thought-leadership and intelligence platform/i)).toBeInTheDocument();
    expect(within(region).getByText(/what is changing, why it matters, and what comes next/i)).toBeInTheDocument();
    expect(region).toHaveClass('hp-light');
  });

  it('renders a lighthouse hero and four supplied editorial images, with no placeholders', () => {
    const { container } = renderSection('dark');
    const region = screen.getByRole('region', { name: /understanding the forces/i });

    expect(within(region).getByText('Featured Analysis')).toBeInTheDocument();
    expect(within(region).getByRole('heading', { name: 'Beyond Automation: The Rise of the Agentic Organization' })).toBeInTheDocument();
    expect(within(region).getByRole('link', { name: /read analysis/i })).toHaveAttribute('href', '/insights/rise-of-the-agentic-organization');

    expect(within(region).getByText('Latest Insights')).toBeInTheDocument();
    expect(within(region).getAllByRole('link', { name: /^read article/i })).toHaveLength(3);
    expect(within(region).getByRole('heading', { name: 'Governing the Age of Autonomous Intelligence' })).toBeInTheDocument();
    expect(within(region).getByRole('heading', { name: 'From Digital Transformation to Intelligent Transformation' })).toBeInTheDocument();
    expect(within(region).getByRole('heading', { name: "Africa's Place in the Next Intelligence Revolution" })).toBeInTheDocument();

    const hero = container.querySelector('.hp-insights-hero-media img');
    expect(hero?.getAttribute('src')).toContain('pharos_digital_lighthouse_at_dusk_hsec');

    const images = container.querySelectorAll('.hp-insights-card-media img');
    expect(images).toHaveLength(4);
    [
      'pharos_africa_digital_network_from_orbit_hsec',
      'pharos_governing_the_age_of_autonomous_intelligence_hsec',
      'pharos_from_digital_transformation_to_intelligent_transformation_hsec',
      'pharos_africa_place_in_the_next_intelligence',
    ].forEach((file, index) => expect(images[index].getAttribute('src')).toContain(file));
    images.forEach((image) => expect(image).toHaveAttribute('alt'));
    expect(screen.queryByText('Image placeholder')).not.toBeInTheDocument();
    expect(container.querySelector('[data-image-slot]')).toBeNull();
  });

  it('links every card to its published article in the research library', () => {
    const { container } = renderSection('light');

    const articleLinks = Array.from(container.querySelectorAll('.hp-insights-card a'));
    expect(articleLinks).toHaveLength(4);
    expect(articleLinks.map((link) => link.getAttribute('href'))).toEqual([
      '/insights/rise-of-the-agentic-organization',
      '/insights/governing-autonomous-intelligence',
      '/insights/digital-to-intelligent-transformation',
      '/insights/africa-next-intelligence-revolution',
    ]);
  });

  it('communicates four visitor benefits and topic navigation', () => {
    renderSection('dark');
    const region = screen.getByRole('region', { name: /understanding the forces/i });
    expect(within(region).getByRole('heading', { name: 'Explore. Understand. Anticipate.' })).toBeInTheDocument();
    [
      'Strategic Perspectives',
      'Research & Analysis',
      'Policy & Governance',
      'Future-Focused Intelligence',
    ].forEach((title) => expect(within(region).getByRole('heading', { name: title })).toBeInTheDocument());

    const topics = within(region).getByRole('navigation', { name: /explore pharos insights by topic/i });
    expect(within(topics).getAllByRole('link')).toHaveLength(7);
    within(topics).getAllByRole('link').forEach((link) => expect(link).toHaveAttribute('href', '/insights'));
  });

  it('closes with valid primary and secondary destinations in both themes', () => {
    const dark = renderSection('dark');
    expect(screen.getByRole('heading', { name: 'The future belongs to those who understand it.' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /explore all insights/i })).toHaveAttribute('href', '/insights');
    expect(screen.getByRole('link', { name: /discover lightspeed/i })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('region', { name: /understanding the forces/i })).toHaveAttribute('data-theme', 'dark');

    dark.unmount();
    renderSection('light');
    expect(screen.getByRole('region', { name: /understanding the forces/i })).toHaveAttribute('data-theme', 'light');
  });

  it('is mounted directly on the homepage, outside the shared reveal wrapper', () => {
    // The section is taller than a viewport, so the motion system's fixed 0.18
    // intersection threshold can never be met and would leave it invisible.
    const home = readFileSync('src/pages/HomePage.tsx', 'utf8');
    expect(home).toContain('<PharosInsightsSection theme={theme} />');
    expect(home).not.toContain('<Reveal><PharosInsightsSection');
  });

  it('does not disturb the separate eight-format InsightsSection used by tests', () => {
    // Guard against accidentally mounting or removing the legacy component.
    const { container } = renderInRouter(<InsightsSection theme="dark" />);
    expect(container.querySelector('details')).not.toBeNull();
  });
});
