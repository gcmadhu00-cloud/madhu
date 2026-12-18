import React from 'react';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Globe,
  PieChart,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { FOCUS_AREAS, FocusAreaItem } from '../data/portfolioData';

function renderFocusIcon(iconName: FocusAreaItem['iconName'], accent: 'violet' | 'emerald') {
  const colorClass = accent === 'violet' ? 'text-violet-300' : 'text-emerald-300';
  const props = { className: `h-5 w-5 ${colorClass}`, 'aria-hidden': true as const };

  switch (iconName) {
    case 'bar-chart':
      return <BarChart3 {...props} />;
    case 'pie-chart':
      return <PieChart {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'database':
      return <Database {...props} />;
    case 'brain':
      return <BrainCircuit {...props} />;
    case 'globe':
      return <Globe {...props} />;
  }
}

export const ServicesSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="services" className="border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-medium text-emerald-300">Areas of Focus</p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Domains of Interest &amp; Practice
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
            Core analytical and development capabilities I am actively building through academic study and project work.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FOCUS_AREAS.map((area, index) => {
            const isViolet = area.accent === 'violet';
            return (
              <motion.article
                key={area.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.38,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="glass-surface group flex flex-col justify-between rounded-2xl p-6 transition-colors duration-150 hover:border-white/20"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                        isViolet
                          ? 'border-violet-400/25 bg-violet-500/10'
                          : 'border-emerald-400/25 bg-emerald-500/10'
                      }`}
                    >
                      {renderFocusIcon(area.iconName, area.accent)}
                    </div>
                    <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                      {area.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-white transition-colors group-hover:text-violet-200">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {area.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/6 pt-3">
                  <span
                    className={`text-xs font-medium ${
                      isViolet ? 'text-violet-300/90' : 'text-emerald-300/90'
                    }`}
                  >
                    Area of interest &amp; study
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
