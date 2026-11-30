import React from 'react';
import { ContactSection } from '../components/ContactSection';
import { FaqSection } from '../components/site/FaqSection';
import { BigImageSection } from '../components/site/BigImageSection';
import { ContactOpening } from '../components/ContactOpening';
import './contact.css';

interface ContactPageProps {
  theme: 'light' | 'dark';
  onRequestBriefing: (summary?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ theme }) => {
    {/*
     * AGENT TEAM NARRATIVE - ContactPage
     * Content fidelity governed by:
     *   - content-writer      | CTA messaging, contact form copy, and briefing prompts
     *   - data-privacy-owner  | GDPR and Malawi DPA compliance for visitor data collection
     * Last audited: 2026-10-18
     */}
  return (
    <div className="contact-page">
      <ContactOpening theme={theme} />
      <ContactSection theme={theme} />
      <FaqSection theme={theme} />
    </div>
  );
};

export default ContactPage;
