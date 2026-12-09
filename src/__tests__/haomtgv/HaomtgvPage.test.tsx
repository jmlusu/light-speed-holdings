import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import { HaomtgvPage } from '../../pages/HAOMTGVPage';

const mockOnRequestBriefing = vi.fn();
const PILLAR_LABELS = ['Select Human Authority', 'Select Agents', 'Select Orchestration', 'Select Memory', 'Select Tools', 'Select Governance', 'Select Value'];

const renderPage = (theme: 'light' | 'dark' = 'dark') =>
  render(
    <MemoryRouter>
      <HaomtgvPage theme={theme} onRequestBriefing={mockOnRequestBriefing} />
    </MemoryRouter>,
  );

describe('HaomtgvPage', () => {
  beforeEach(() => vi.clearAllMocks());

  it('renders the redesigned hero and canonical proposition', () => {
    renderPage();
    expect(screen.getByText('Operating Architecture')).toHaveClass('text-ls-cyan');
    expect(screen.getByRole('heading', { level: 1, name: /Architecture Behind AI-Native Companies/i })).toHaveAttribute('id', 'haomtgv-title');
    expect(screen.getByText('Human Authority. Governed Agents. Measured Value.')).toBeInTheDocument();
    expect(screen.getByText('ASPIRE. ACT. ACHIEVE.')).toBeInTheDocument();
  });

  it('renders the architectural thesis and integrated system sections', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'AI Executes. Humans Decide.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'An Integrated System. Not Seven Isolated Components.' })).toBeInTheDocument();
    expect(screen.getByLabelText('Relationship between human authority, governed execution, and measurable value')).toBeInTheDocument();
  });

  it('renders seven canonical dimensions in order', () => {
    renderPage();
    const buttons = PILLAR_LABELS.map((label) => screen.getByRole('button', { name: new RegExp(label, 'i') }));
    expect(buttons.map((button) => button.textContent?.trim().charAt(0))).toEqual(['H', 'A', 'O', 'M', 'T', 'G', 'V']);
    expect(document.getElementById('dimensions-explorer')).toBeInTheDocument();
  });

  it('updates the dimension detail panel when a dimension is selected', () => {
    renderPage();
    const governance = screen.getByRole('button', { name: /Select Governance/i });
    fireEvent.click(governance);
    expect(governance).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('heading', { level: 3, name: 'Governance' }).length).toBeGreaterThan(0);
    expect(screen.getByText('How do we control agents?')).toBeInTheDocument();
    expect(screen.getByText('No control plane; agents run unchecked.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Select Human Authority' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('keeps governance and execution content functional', () => {
    renderPage('light');
    expect(document.getElementById('governance-matrix')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Autonomy Without Losing Control.' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: /five-tier human approval matrix/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'From Human Intent to Measurable Outcomes.' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Closed-Loop AI Pipeline Diagram/i })).toBeInTheDocument();
  });

  it('opens the briefing flow from both page CTAs', () => {
    renderPage();
    const ctas = screen.getAllByRole('button', { name: /Request an Architecture Briefing/i });
    fireEvent.click(ctas[0]);
    fireEvent.click(ctas[1]);
    expect(mockOnRequestBriefing).toHaveBeenCalledTimes(2);
    expect(mockOnRequestBriefing).toHaveBeenLastCalledWith(expect.stringContaining('HAOMTGV Operating Architecture Briefing'));
  });

  it('provides stable navigation anchors and enterprise links', () => {
    renderPage();
    expect(screen.getByRole('link', { name: /Explore the Architecture/i })).toHaveAttribute('href', '#dimensions-explorer');
    expect(screen.getByRole('link', { name: /^What We Do$/i })).toHaveAttribute('href', '/what-we-do');
    expect(screen.getByRole('link', { name: /AI Assessment/i })).toHaveAttribute('href', '/ai-assessment');
    expect(screen.getByRole('link', { name: /Pharos/i })).toHaveAttribute('href', '/pharos');
    expect(screen.getByRole('link', { name: /Explore What We Do/i })).toHaveAttribute('href', '/what-we-do');
  });

  it('uses the correct theme surface classes', () => {
    const { container, rerender } = renderPage('light');
    expect(container.querySelector('main')).toHaveClass('bg-ls-grey-light');
    rerender(<MemoryRouter><HaomtgvPage theme="dark" onRequestBriefing={mockOnRequestBriefing} /></MemoryRouter>);
    expect(container.querySelector('main')).toHaveClass('bg-[#050B1A]');
  });
});
