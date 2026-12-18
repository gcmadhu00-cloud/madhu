import React from 'react';
import { ArrowDownRight, Download, Github, Linkedin } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onDownloadResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onDownloadResume,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const hasLinkedIn = Boolean(PORTFOLIO_PROFILE.socialLinks.linkedinUrl.trim());
  const hasGitHub = Boolean(PORTFOLIO_PROFILE.socialLinks.githubUrl.trim());

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-white/8 pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Subtle floating ambient gradient elements */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -18, 0], x: [0, 12, 0] }
          }
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-28 left-1/4 h-[26rem] w-[26rem] rounded-full bg-violet-700/20 blur-[120px]"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, 16, 0], x: [0, -14, 0] }
          }
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-24 right-1/6 h-[22rem] w-[22rem] rounded-full bg-emerald-600/15 blur-[120px]"
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-sm font-medium tracking-wide text-emerald-300/90">
              MCA Data Science Student · Chanakya University
            </p>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-white"
              style={{
                fontSize: 'clamp(2.15rem, 4vw, 3.5rem)',
                lineHeight: 1.12,
                textWrap: 'balance',
              }}
            >
              Hello, I&apos;m{' '}
              <span className="bg-gradient-to-r from-violet-300 via-violet-200 to-emerald-300 bg-clip-text text-transparent">
                Madhu G C
              </span>{' '}
              – Aspiring Data Analyst &amp; Data Science Enthusiast.
            </h1>

            <p className="mt-5 text-base font-medium leading-relaxed text-violet-200/90 sm:text-lg">
              {PORTFOLIO_PROFILE.roleLine}
            </p>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-300 sm:text-base">
              {PORTFOLIO_PROFILE.heroIntro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreProjects}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-violet-500 active:scale-[0.98]"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-6 py-3 text-sm font-semibold text-emerald-200 whitespace-nowrap shrink-0 transition-all duration-150 hover:border-emerald-400/60 hover:bg-emerald-500/20 active:scale-[0.98]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              {(hasLinkedIn || hasGitHub) && (
                <div className="flex items-center gap-2 pl-1">
                  {hasLinkedIn && (
                    <a
                      href={PORTFOLIO_PROFILE.socialLinks.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Madhu G C on LinkedIn"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition-colors hover:border-violet-400/50 hover:text-white"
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
                      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-white"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Circular Profile / Emblem Frame */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full bg-gradient-to-tr from-violet-600/35 via-purple-500/20 to-emerald-400/35 blur-2xl"
              />
              <div className="relative rounded-full bg-gradient-to-tr from-violet-500/70 via-white/15 to-emerald-400/70 p-[2px] shadow-2xl">
                <div className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-full bg-[#120F1D] sm:h-80 sm:w-80">
                  {PORTFOLIO_PROFILE.portraitUrl ? (
                    <SafeImage
                      src={PORTFOLIO_PROFILE.portraitUrl}
                      alt="Portrait of Madhu G C"
                      fallbackLabel="Madhu G C"
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#19142B] via-[#110E1B] to-[#0D1917] p-6 text-center">
                      <svg
                        viewBox="0 0 200 200"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                      >
                        <circle
                          cx="100"
                          cy="100"
                          r="78"
                          fill="none"
                          stroke="#8B5CF6"
                          strokeWidth="0.75"
                          strokeDasharray="4 6"
                        />
                        <circle
                          cx="100"
                          cy="100"
                          r="56"
                          fill="none"
                          stroke="#34D399"
                          strokeWidth="0.75"
                          strokeDasharray="2 5"
                        />
                        <circle cx="100" cy="22" r="2.5" fill="#A78BFA" />
                        <circle cx="178" cy="100" r="2.5" fill="#34D399" />
                        <circle cx="100" cy="178" r="2.5" fill="#A78BFA" />
                        <circle cx="22" cy="100" r="2.5" fill="#34D399" />
                      </svg>
                      <span className="relative font-display text-4xl font-bold tracking-tight bg-gradient-to-r from-violet-300 to-emerald-300 bg-clip-text text-transparent sm:text-5xl">
                        MGC
                      </span>
                      <span className="relative mt-2 font-display text-sm font-semibold text-white">
                        {PORTFOLIO_PROFILE.name}
                      </span>
                      <span className="relative mt-1 font-mono text-[11px] text-slate-300">
                        Data Science · Python · AI
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width anchor strip below Hero split */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-white/8 rounded-xl border border-white/8 bg-[#120F1D]/70 backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-4">
            <p className="text-xs font-medium text-slate-400">Undergraduate Foundation</p>
            <p className="mt-1 text-sm font-semibold text-white">
              BCA · Government Home Science College
            </p>
          </div>
          <div className="px-6 py-4">
            <p className="text-xs font-medium text-slate-400">Postgraduate Specialization</p>
            <p className="mt-1 text-sm font-semibold text-white tabular-nums">
              MCA Data Science · Expected 2028
            </p>
          </div>
          <div className="px-6 py-4">
            <p className="text-xs font-medium text-slate-400">Primary Focus Areas</p>
            <p className="mt-1 text-sm font-semibold text-emerald-300">
              Data Analytics · Python · SQL · AI &amp; NLP
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
