import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Areas of Focus' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const hasLinkedIn = Boolean(PORTFOLIO_PROFILE.socialLinks.linkedinUrl.trim());
  const hasGitHub = Boolean(PORTFOLIO_PROFILE.socialLinks.githubUrl.trim());

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/8 bg-[#07070B] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <p className="font-display text-lg font-bold text-white">
              {PORTFOLIO_PROFILE.name}
            </p>
            <p className="mt-1.5 text-sm text-slate-300">
              {PORTFOLIO_PROFILE.tagline}
            </p>
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-emerald-300 transition-colors hover:text-emerald-200"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{PORTFOLIO_PROFILE.email}</span>
            </a>

            {(hasLinkedIn || hasGitHub) && (
              <div className="mt-4 flex items-center gap-2.5">
                {hasLinkedIn && (
                  <a
                    href={PORTFOLIO_PROFILE.socialLinks.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Madhu G C on LinkedIn"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-violet-400/50 hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
                {hasGitHub && (
                  <a
                    href={PORTFOLIO_PROFILE.socialLinks.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Madhu G C on GitHub"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-emerald-400/50 hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2.5">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="text-sm text-slate-300 whitespace-nowrap transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} {PORTFOLIO_PROFILE.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleScrollTop}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/40 hover:bg-white/10 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
