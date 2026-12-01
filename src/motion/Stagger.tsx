import React, { ReactNode } from 'react';
import { Reveal } from './Reveal';

export interface StaggerProps {
  children: ReactNode;
  className?: string;
}

export const Stagger: React.FC<StaggerProps> = ({ children, className = '' }) => (
  <Reveal variant="stagger" className={className}>{children}</Reveal>
);

export default Stagger;
