import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import { HAOMTGVArchitectureSection } from '../../components/home/HAOMTGVArchitectureSection';
import { ARCHITECTURE_DIMENSIONS } from '../../components/haomtgv/HaomtgvUnifiedArchitecture';

const renderSection = (theme: 'light' | 'dark') =>
  render(
    <MemoryRouter>
      <HAOMTGVArchitectureSection theme={theme} />
    </MemoryRouter>,
  );

describe('HAOMTGVArchitectureSection (homepage)', () => {
  it('renders the dedicated architecture region', () => {
    renderSection('dark');
    const section = screen.getByRole('region', { name: /HAOMTGV operating architecture/i });
    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute('id', 'haomtgv-architecture');
  });

  it('renders all seven architecture dimensions with their taglines', () => {
    renderSection('light');
    expect(ARCHITECTURE_DIMENSIONS).toHaveLength(7);
    for (const dimension of ARCHITECTURE_DIMENSIONS) {
      expect(screen.getAllByText(dimension.title).length).toBeGreaterThan(0);
      expect(screen.getAllByText(dimension.tagline).length).toBeGreaterThan(0);
    }
  });

  it('renders the preserved architecture explanation verbatim', () => {
    renderSection('light');
    expect(
      screen.getByText(/HAOMTGV is the operating architecture behind the LightSpeed AI-Native Company Builder/),
    ).toBeInTheDocument();
  });

  it('renders the operating journey steps', () => {
    renderSection('dark');
    expect(screen.getByText('Strategic Intent & Boundary Definition')).toBeInTheDocument();
    expect(screen.getByText('Outcome Feedback & Strategy Refinement')).toBeInTheDocument();
  });
});
