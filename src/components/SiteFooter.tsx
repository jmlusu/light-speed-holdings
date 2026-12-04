import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '@/components/site/Logo.tsx';

interface SiteFooterProps {
  theme: 'light' | 'dark';
}

interface FooterLink {
  name: string;
  to: string;
  external?: boolean;
}

interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

const COLUMNS: FooterColumn[] = [
  {
    heading: 'CAPABILITIES',
    links: [
      { name: 'What We Do', to: '/what-we-do' },
      { name: 'HAOMTGV Framework', to: '/haomtgv' },
      { name: 'AI Assessment', to: '/ai-assessment' },
      { name: 'Contact Us', to: '/contact' },
    ],
  },
  {
    heading: 'RESEARCH & COMPANY',
    links: [
      { name: 'Pharos', to: '/insights' },
      { name: 'About Us', to: '/about' },
      { name: 'FAQ', to: '/faq' },
      { name: 'Contact Us', to: '/contact' },
      { name: 'Privacy Policy', to: '/legal/privacy' },
      { name: 'Terms of Service', to: '/legal/terms' },
    ],
  },
  {
    heading: 'CONNECT',
    links: [
      { name: 'Facebook', to: 'https://facebook.com/lightspeedholdings', external: true },
      { name: 'X', to: 'https://x.com/lightspeedholdings', external: true },
      { name: 'Instagram', to: 'https://instagram.com/lightspeedholdings', external: true },
      { name: 'LinkedIn', to: 'https://linkedin.com/company/lightspeedholdings', external: true },
    ],
  },
];

export const SiteFooter: React.FC<SiteFooterProps> = ({ theme }) => {
  const isLight = theme === 'light';

  return (
    <footer className={`w-full pt-2 sm:pt-4 pb-0 mt-0 border-t relative overflow-hidden transition-colors duration-300 backdrop-blur-md shadow-2xl ${
    <footer className={`w-full pt-[27px] sm:pt-[31.5px] pb-[9px] mt-0 border-t relative overflow-hidden transition-colors duration-300 backdrop-blur-md shadow-2xl ${
      isLight
        ? 'bg-[#F2F2F2] border-slate-300 text-[#070A40]'
        : 'bg-[#070A40] border-ls-cyan/30 text-white shadow-[0_-10px_30px_rgba(0,0,0,0.8)]'
    }`}>
      <div className="px-6 lg:px-12 max-w-7xl mx-auto w-full relative z-10">
        <div className={`flex flex-wrap items-start justify-between gap-x-4 gap-y-1 pb-0.5 border-b ${
        <div className={`flex flex-wrap items-start justify-between gap-x-16 gap-y-2 pb-3 border-b ${
          isLight ? 'border-slate-300/60' : 'border-ls-cyan/20'
        }`}>
          <div className="max-w-md">
            <div className="inline-flex items-center gap-3">
              <Link to="/" className="flex items-center gap-3 group cursor-pointer border-none">
                <Logo size={16} theme={theme} instance="repeat" />
              </Link>
              <div className="flex flex-col">
                <span className={`text-[0.8em] font-bold tracking-widest uppercase font-sans ${
                  isLight ? 'text-[#070A40]' : 'text-white'
                }`}>
                  LightSpeed Holdings Limited
                </span>
                <span className={`text-[9px] tracking-[0.2em] font-bold font-body ${
                  isLight ? 'text-ls-red' : 'text-ls-cyan'
                }`}>
                  Lilongwe, Malawi // Aspire. Act. Achieve.
                </span>
              </div>
            </div>
          </div>

          <div className={`flex flex-col gap-0.5 p-0.5 border rounded-xl backdrop-blur-md transition-colors duration-300 min-w-[220px] ${
            <p className={`mt-2 text-[10px] sm:text-[11px] leading-tight font-sans max-w-lg ${
              isLight ? 'text-slate-600' : 'text-[#9CA3AF]'
            }`}>
              LightSpeed Holdings is an AI-native strategy, venture-building, and technology company. We design governed agentic systems for organisations.
            </p>
          </div>

          <div className={`flex flex-col gap-1 p-1.5 border rounded-xl backdrop-blur-md transition-colors duration-300 min-w-[260px] ${
            isLight
              ? 'border-slate-300 bg-white/60 shadow-sm'
              : 'border-ls-cyan/30 bg-[#070A40]/80'
          }`}>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full shadow-[0_0_8px] ${
                isLight ? 'bg-ls-red shadow-ls-red/40' : 'bg-ls-cyan shadow-[#00BFFF]'
              }`} />
              <span className={`text-[9px] font-bold tracking-[0.2em] uppercase font-sans ${
                isLight ? 'text-ls-red' : 'text-ls-cyan'
              }`}>
                North Star
              </span>
            </div>
            <p className={`text-sm sm:text-base font-bold leading-tight font-sans ${
              isLight ? 'text-[#070A40]' : 'text-white'
            }`}>
              We build AI-native companies.
            </p>
            <div className={`text-[9px] font-body tabular-nums pt-1 border-t ${
            <div className={`text-[10px] font-body tabular-nums pt-0.5 border-t ${
              isLight ? 'border-slate-200 text-slate-500' : 'border-white/10 text-[#9CA3AF]'
            }`}>
              FRAMEWORK: HAOMTGV // HUMAN ACCOUNTABILITY
            </div>
          </div>
        </div>

        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 py-1 border-b ${
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 py-4 border-b ${
          isLight ? 'border-slate-300/60' : 'border-white/10'
        }`}>
          {COLUMNS.map((col, idx) => (
            <nav
              key={col.heading}
              aria-label={col.heading}
              className={`p-0.25 sm:p-0.5 border-b sm:border-b-0 ${
              className={`p-1 sm:p-1.5 border-b sm:border-b-0 ${
                isLight ? 'border-slate-200' : 'border-white/10'
              } ${
                idx !== COLUMNS.length - 1 ? `sm:border-r ${isLight ? 'border-slate-200' : 'border-white/10'}` : ''
              }`}
            >
              <h3 className="text-[9px] font-bold tracking-[0.1em] text-ls-red uppercase mb-0.5 font-sans flex items-center gap-0.5">
                <span className="w-1 h-3 bg-ls-red inline-block" />
                {col.heading}
              </h3>
              <ul className="space-y-0.25">
              <h3 className="text-[11px] font-bold tracking-[0.2em] text-ls-red uppercase mb-1.5 font-sans flex items-center gap-2">
                <span className="w-1 h-3 bg-ls-red inline-block" />
                {col.heading}
              </h3>
              <ul className="space-y-0">
                {col.links.map((link) => (
                  <li key={link.name}>
                    {link.external ? (
                      <a
                        href={link.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`text-[0.85em] leading-relaxed font-normal transition-colors cursor-pointer border-b border-transparent block py-0.05 ${
                        className={`text-[10px] leading-none font-normal transition-colors cursor-pointer border-b border-transparent block py-0 ${
                          isLight
                            ? 'text-slate-600 hover:text-ls-red hover:border-ls-red'
                            : 'text-[#9CA3AF] hover:text-ls-cyan hover:border-ls-cyan'
                        }`}
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        to={link.to}
                        className={`text-[0.85em] leading-relaxed font-normal transition-colors cursor-pointer border-b border-transparent block py-0.05 ${
                        className={`text-[10px] leading-none font-normal transition-colors cursor-pointer border-b border-transparent block py-0 ${
                          isLight
                            ? 'text-slate-600 hover:text-ls-red hover:border-ls-red'
                            : 'text-[#9CA3AF] hover:text-ls-cyan hover:border-ls-cyan'
                        }`}
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className={`pt-0.15 flex flex-col md:flex-row items-center justify-between gap-0.15 text-[0.8em] ${
        <div className={`pt-2 flex flex-col md:flex-row items-center justify-between gap-1.5 text-xs ${
          isLight ? 'text-slate-500' : 'text-[#9CA3AF]'
        }`}>
          <div className="flex flex-col gap-0.5 text-center md:text-left font-sans">
            <span className={isLight ? 'text-slate-700' : 'text-slate-300'}>© {new Date().getFullYear()} LightSpeed Holdings Limited. All rights reserved.</span>
          </div>
          <div className={`flex items-center gap-2.5 font-body text-[0.85em] tracking-wider uppercase ${
          <div className={`flex items-center gap-1 font-body text-[10px] tracking-wider uppercase ${
            isLight ? 'text-ls-red' : 'text-ls-cyan'
          }`}>
            <span className="inline-flex items-center gap-1">
              <span className={`w-1.5 h-1.5 shadow-[0_0_6px] ${
                isLight ? 'bg-ls-red shadow-ls-red/40' : 'bg-ls-cyan shadow-[#00BFFF]'
              }`} />
              GOVERNED OPERATING MODEL
            </span>
            <span className={isLight ? 'text-slate-300' : 'text-white/20'}>|</span>
            <span className={`font-bold tracking-widest uppercase ${
              isLight ? 'text-[#070A40]' : 'text-white'
            }`}>AI-Native Operations.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
