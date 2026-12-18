import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_PILLARS, PORTFOLIO_PROFILE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export const AboutSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-medium text-violet-300">About Me</p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Driven by curiosity, analytical thinking, and practical technology.
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Left Profile Visual Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            {PORTFOLIO_PROFILE.portraitUrl ? (
              <div className="glass-surface flex h-full flex-col overflow-hidden rounded-2xl p-3">
                <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-[#131020] lg:h-full">
                  <SafeImage
                    src={PORTFOLIO_PROFILE.portraitUrl}
                    alt="Madhu G C — MCA Data Science Student"
                    fallbackLabel="Madhu G C"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09090D]/90 via-[#09090D]/40 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4">
                    <p className="font-display text-base font-semibold text-white">
                      {PORTFOLIO_PROFILE.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">
                      BCA Graduate · MCA Data Science Student at Chanakya University
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="glass-surface flex h-full flex-col justify-between rounded-2xl bg-gradient-to-br from-[#171229]/90 via-[#110E1B]/95 to-[#0D1917]/90 p-7 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-3xl font-bold tracking-tight bg-gradient-to-r from-violet-300 to-emerald-300 bg-clip-text text-transparent">
                      MGC
                    </span>
                    <span className="font-mono text-xs text-emerald-300">
                      Profile Overview
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-white">
                    {PORTFOLIO_PROFILE.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-violet-200">
                    MCA Data Science Student · Chanakya University
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    BCA Graduate · Government Home Science College
                  </p>
                </div>

                {/* Clean geometric data-grid motif */}
                <div aria-hidden="true" className="my-8 grid grid-cols-6 gap-2 opacity-60">
                  {Array.from({ length: 18 }).map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-2 rounded-sm ${
                        idx % 5 === 0
                          ? 'bg-emerald-400/50'
                          : idx % 3 === 0
                            ? 'bg-violet-400/45'
                            : 'bg-white/10'
                      }`}
                    />
                  ))}
                </div>

                <div className="space-y-3 border-t border-white/10 pt-5 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-xs text-slate-400">Core Track</span>
                    <span className="font-medium text-slate-200">Data Science &amp; Analytics</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-xs text-slate-400">Languages</span>
                    <span className="font-medium text-slate-200">Python · SQL · JavaScript</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-xs text-slate-400">Expected MCA</span>
                    <span className="font-mono text-xs font-medium text-emerald-300 tabular-nums">
                      2028
                    </span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Biography & Four Pillars */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-8 lg:col-span-7"
          >
            <div className="glass-surface rounded-2xl p-6 sm:p-8">
              <p className="text-base leading-[1.75] text-slate-200 sm:text-[17px]">
                {PORTFOLIO_PROFILE.aboutBiography}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_PILLARS.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className="glass-surface-subtle rounded-xl p-5 transition-colors duration-150 hover:border-white/15"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <span className="font-mono text-xs text-emerald-300/90 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
