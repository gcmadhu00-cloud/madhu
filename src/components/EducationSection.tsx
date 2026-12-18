import React from 'react';
import { BookOpen, GraduationCap } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-medium text-emerald-300">Academic Background</p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Education Timeline
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
            Building from undergraduate computer applications into specialized postgraduate study in Data Science.
          </p>
        </div>

        <div className="relative pl-8 sm:pl-12">
          {/* Vertical timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3.5 w-px bg-gradient-to-b from-violet-400/70 via-purple-400/40 to-emerald-400/70 sm:left-5"
          />

          <div className="space-y-8">
            {EDUCATION_TIMELINE.map((edu, index) => {
              const isPursuing = edu.status.toLowerCase() === 'pursuing';
              return (
                <motion.article
                  key={edu.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative"
                >
                  {/* Timeline Icon Node */}
                  <div
                    aria-hidden="true"
                    className={`absolute -left-8 top-6 flex h-7 w-7 items-center justify-center rounded-full border bg-[#0E0B18] sm:-left-12 sm:h-10 sm:w-10 ${
                      isPursuing
                        ? 'border-violet-400/70 text-violet-300'
                        : 'border-emerald-400/70 text-emerald-300'
                    }`}
                  >
                    {isPursuing ? (
                      <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
                    ) : (
                      <BookOpen className="h-4 w-4 sm:h-5 sm:w-5" />
                    )}
                  </div>

                  <div className="glass-surface rounded-2xl p-6 transition-colors duration-150 hover:border-white/15 sm:p-8">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <p className="text-xs font-medium text-slate-400 tabular-nums">
                          {edu.status}
                          {edu.expectedGraduation && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span>Expected Graduation: {edu.expectedGraduation}</span>
                            </>
                          )}
                        </p>
                        <h3 className="mt-1.5 font-display text-xl font-bold text-white sm:text-2xl">
                          {edu.degree} – {edu.fullTitle}
                        </h3>
                      </div>

                      <span
                        className={`font-mono text-xs font-medium whitespace-nowrap shrink-0 ${
                          isPursuing ? 'text-violet-300' : 'text-emerald-300'
                        }`}
                      >
                        {edu.specialization ? `Specialization: ${edu.specialization}` : 'Degree Completed'}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-semibold text-violet-200">
                      Institution: {edu.institution}
                    </p>

                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
                      {edu.summary}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
