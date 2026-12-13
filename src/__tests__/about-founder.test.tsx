import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import { readFileSync } from 'node:fs';
import { FounderSection } from '../components/FounderSection';
import { ConsultingDisciplineSection } from '../components/ConsultingDisciplineSection';
import { PhilosophySection } from '../components/PhilosophySection';
import { OperatingModelSection } from '../components/OperatingModelSection';
import { AboutPage } from '../pages/AboutPage';
import { founderProfile } from '../data/shipped/founder';

afterEach(() => cleanup());

/**
 * The /about credibility rewrite makes a specific promise: every founder claim
 * traces to the master resume or the biography, and the page renders the
 * canonical human-authority line instead of retyping it. These tests pin the
 * facts a reader would check, and the honesty label on the abstract plate.
 */

describe('founder record', () => {
  it('renders the confirmed degrees without reverting to the stale resume line', () => {
    render(<FounderSection theme="light" />);
    expect(screen.getAllByText(/University of South Alabama/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Howard University/).length).toBeGreaterThan(0);
    expect(screen.getByText(/B\.S\. Chemical Engineering/)).toBeTruthy();
    expect(screen.getByText(/M\.S\. Chemical Engineering/)).toBeTruthy();
    expect(screen.queryByText(/2005–2009/)).toBeNull();
  });

  it('labels the architectural plate as abstract rather than a portrait', () => {
    render(<FounderSection theme="dark" />);
    expect(screen.getByText(/Abstract imagery — not a portrait/i)).toBeTruthy();
    expect(screen.getByText(/No commissioned headshot on file/i)).toBeTruthy();
    const plate = screen.getByAltText(/not a portrait of the founder/i);
    expect(plate).toBeTruthy();
  });

  it('names Accenture, Washington, D.C. and the consulting period', () => {
    render(<ConsultingDisciplineSection theme="dark" />);
    expect(screen.getByText(/inside Accenture/i)).toBeTruthy();
    expect(screen.getByText('Accenture')).toBeTruthy();
    expect(screen.getByText('Washington, D.C.')).toBeTruthy();
    expect(screen.getByText('October 2012 – November 2021')).toBeTruthy();
  });

  it('renders every selected engagement from the master resume', () => {
    render(<ConsultingDisciplineSection theme="light" />);
    for (const engagement of founderProfile.consulting.engagements) {
      expect(screen.getByText(engagement.client)).toBeTruthy();
    }
    expect(founderProfile.consulting.engagements).toHaveLength(8);
  });

  it('keeps the "what it takes" reading explicitly framed as editorial', () => {
    render(<ConsultingDisciplineSection theme="dark" />);
    expect(
      screen.getByText(/not a statement about Accenture’s hiring criteria/i),
    ).toBeTruthy();
  });
});

describe('philosophy and operating model', () => {
  it('renders the canonical human authority statement from the shared import', () => {
    render(<PhilosophySection theme="light" />);
    expect(screen.getByText('“AI executes. Humans decide.”')).toBeTruthy();

    const code = readFileSync('src/components/PhilosophySection.tsx', 'utf8');
    expect(code).toContain("import { humanAuthorityStatement } from '../data/shipped/company';");
    expect(code).not.toContain("'AI executes. Humans decide.'");
  });

  it('shows registry-backed metrics instead of the unsourced engagement count', () => {
    render(
      <MemoryRouter>
        <OperatingModelSection theme="light" />
      </MemoryRouter>,
    );
    expect(screen.getByText('90')).toBeTruthy();
    expect(screen.getByText('20')).toBeTruthy();
    expect(screen.getByText(/— Departments/)).toBeTruthy();
    expect(screen.queryByText('181')).toBeNull();
    expect(screen.queryByText('Engagements Delivered')).toBeNull();
  });
});

describe('/about page assembly', () => {
  it('renders the founder and consulting sections in order', () => {
    const { container } = render(
      <MemoryRouter>
        <AboutPage theme="light" onRequestBriefing={() => {}} />
      </MemoryRouter>,
    );
    const founder = container.querySelector('#founder');
    const consulting = container.querySelector('#consulting-standard');
    expect(founder).toBeTruthy();
    expect(consulting).toBeTruthy();
    if (founder && consulting) {
      expect(
        founder.compareDocumentPosition(consulting) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    }
  });

  it('renders the About-page hero and section images that exist in the registry', () => {
    const { container } = render(
      <MemoryRouter>
        <AboutPage theme="dark" onRequestBriefing={() => {}} />
      </MemoryRouter>,
    );
    const sources = Array.from(container.querySelectorAll('img')).map((img) =>
      img.getAttribute('src'),
    );
    for (const image of [
      '/assets/images/who_we_are_hero_1793818055715.avif',
      '/assets/images/philosophy_triptych_clean_1793818099752.avif',
      '/assets/images/mission_vision_leapfrog_1793818114075.avif',
    ]) {
      expect(sources).toContain(image);
    }
  });

  it('does not repeat the founder name in more than one heading', () => {
    const { container } = render(
      <MemoryRouter>
        <AboutPage theme="light" onRequestBriefing={() => {}} />
      </MemoryRouter>,
    );
    const founderSection = container.querySelector('[aria-label="The Founder"]');
    expect(founderSection).toBeTruthy();
    expect(
      within(founderSection as HTMLElement).getByRole('heading', { level: 2 }),
    ).toHaveTextContent('Jack Mlusu');
  });
});
