import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '@/components/site/Logo.tsx';

interface SiteFooterProps {
  theme: 'light' | 'dark';
}

interface FooterLinkItem {
  name: string;
  to: string;
  external?: boolean;
}

interface FooterColumn {
  heading: string;
  links: FooterLinkItem[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Capabilities',
    links: [
      { name: 'What We Do', to: '/what-we-do' },
      { name: 'HAOMTGV Framework', to: '/haomtgv' },
      { name: 'AI Assessment', to: '/ai-assessment' },
      { name: 'Contact Us', to: '/contact' },
    ],
  },
  {
    heading: 'Research & Company',
    links: [
      { name: 'Pharos', to: '/insights' },
      { name: 'About Us', to: '/about' },
      { name: 'FAQ', to: '/faq' },
      { name: 'Privacy Policy', to: '/legal/privacy' },
      { name: 'Terms of Service', to: '/legal/terms' },
    ],
  },
  {
    heading: 'Connect',
    links: [
      {
        name: 'Facebook',
        to: 'https://facebook.com/lightspeedholdings',
        external: true,
      },
      {
        name: 'X',
        to: 'https://x.com/lightspeedholdings',
        external: true,
      },
      {
        name: 'Instagram',
        to: 'https://instagram.com/lightspeedholdings',
        external: true,
      },
      {
        name: 'LinkedIn',
        to: 'https://linkedin.com/company/lightspeedholdings',
        external: true,
      },
    ],
  },
];

export const SiteFooter: React.FC<SiteFooterProps> = ({ theme }) => {
  return (
    <footer className="relative w-full bg-[#070A40] text-white border-t border-white/10 overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00BFFF]/50 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-7 border-b border-white/10">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center gap-3.5 mb-3">
                <Link
                  to="/"
                  aria-label="LightSpeed Holdings Limited Home"
                  className="shrink-0 transition-opacity hover:opacity-90"
                >
                  <Logo size={42} theme={theme} instance="footer-brand" />
                </Link>
                <div>
                  <h2 className="text-sm sm:text-base font-bold tracking-[0.16em] uppercase text-white leading-none">
                    LightSpeed Holdings Limited
                  </h2>
                  <p className="text-[11px] font-mono tracking-[0.14em] text-[#00BFFF] mt-1.5">
                    Lilongwe, Malawi // Aspire. Act. Achieve.
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-[13px] text-slate-300/85 leading-relaxed max-w-md">
                AI-native strategy, venture-building, and technology company designing governed agentic systems for organisations.
              </p>
            </div>

            <div className="relative pl-3.5 py-2.5 pr-4 rounded-r-md bg-white/[0.03] border-l-2 border-[#00BFFF] border-y border-r border-white/[0.07] max-w-md">
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <span className="text-[10px] font-mono font-semibold tracking-[0.2em] uppercase text-[#00BFFF]">
                  North Star
                </span>
                <span className="text-[10px] font-mono tracking-[0.12em] uppercase text-slate-400">
                  HAOMTGV // Human Accountability
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white tracking-wide">
                We build AI-native companies.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 lg:pl-6 lg:border-l lg:border-white/10">
            {FOOTER_COLUMNS.map((col) => (
              <nav key={col.heading} aria-label={col.heading} className="min-w-0">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className="inline-block w-0.5 h-3 bg-[#E63946] shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-[11px] font-bold tracking-[0.18em] uppercase text-white/95">
                    {col.heading}
                  </h3>
                </div>

                <ul className="space-y-1.5 text-xs sm:text-[13px] text-slate-300/80">
                  {col.links.map((item) => (
                    <li key={`${col.heading}-${item.name}`}>
                      {item.external ? (
                        <a
                          href={item.to}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-[#00BFFF] transition-colors duration-150"
                        >
                          {item.name}
                        </a>
                      ) : (
                        <Link
                          to={item.to}
                          className="inline-block hover:text-[#00BFFF] transition-colors duration-150"
                        >
                          {item.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-slate-400">
          <p>
            © {new Date().getFullYear()} LightSpeed Holdings Limited. All rights reserved.
          </p>

          <div className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00BFFF]" aria-hidden="true" />
            <span className="text-[#00BFFF]">Governed Operating Model</span>
            <span className="text-white/25">|</span>
            <span className="text-white/90">AI-Native Operations</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
