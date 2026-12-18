import React from 'react';
import { Download, FileText, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  EDUCATION_TIMELINE,
  FOCUS_AREAS,
  PORTFOLIO_PROFILE,
  PROJECTS,
  SkillCategory,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';

interface ResumeSectionProps {
  onDownloadResume: () => void;
}

const SKILL_CATEGORIES: SkillCategory[] = [
  'Programming',
  'Database Management',
  'Data Analytics',
  'Artificial Intelligence',
];

export const ResumeSection: React.FC<ResumeSectionProps> = ({ onDownloadResume }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="resume" className="border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-emerald-300">Curriculum Vitae</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Resume Preview
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
              A structured summary of academic qualifications, technical foundations, and project work—ready to download as a formatted PDF.
            </p>
          </div>

          <button
            type="button"
            onClick={onDownloadResume}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-[#06130E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-emerald-400 active:scale-[0.98]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume (PDF)</span>
          </button>
        </div>

        {/* Document Preview Wrapper */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface mt-10 rounded-2xl p-3 sm:p-6"
        >
          {/* Paper Sheet */}
          <div className="mx-auto max-w-4xl rounded-xl bg-[#FAF9FC] p-6 text-[#181622] shadow-2xl sm:p-10">
            {/* Resume Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#141122] sm:text-3xl">
                  {PORTFOLIO_PROFILE.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-violet-700">
                  {PORTFOLIO_PROFILE.roleLine}
                </p>
              </div>
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-violet-700"
              >
                <Mail className="h-4 w-4 text-violet-700" aria-hidden="true" />
                <span>{PORTFOLIO_PROFILE.email}</span>
              </a>
            </div>

            {/* Profile Summary */}
            <div className="mt-6">
              <h4 className="font-display text-xs font-bold tracking-wider text-slate-500 uppercase">
                Profile Summary
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {PORTFOLIO_PROFILE.aboutBiography}
              </p>
            </div>

            {/* Education */}
            <div className="mt-7">
              <h4 className="font-display text-xs font-bold tracking-wider text-slate-500 uppercase">
                Education
              </h4>
              <div className="mt-3 space-y-3">
                {EDUCATION_TIMELINE.map((edu) => (
                  <div
                    key={edu.id}
                    className="flex flex-col justify-between gap-1 border-b border-slate-100 pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#141122]">
                        {edu.degree} – {edu.fullTitle}
                      </p>
                      <p className="text-xs text-slate-600">
                        {edu.institution}
                        {edu.specialization ? ` · Specialization: ${edu.specialization}` : ''}
                      </p>
                    </div>
                    <p className="font-mono text-xs font-medium text-emerald-700 tabular-nums">
                      {edu.status}
                      {edu.expectedGraduation ? ` · Expected ${edu.expectedGraduation}` : ''}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Skills */}
            <div className="mt-7">
              <h4 className="font-display text-xs font-bold tracking-wider text-slate-500 uppercase">
                Technical Skills
              </h4>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SKILL_CATEGORIES.map((category) => {
                  const skills = TECHNICAL_SKILLS.filter((s) => s.category === category)
                    .map((s) => s.name)
                    .join(' · ');
                  return (
                    <div key={category} className="rounded-lg bg-slate-100/80 px-3.5 py-2.5">
                      <p className="text-xs font-semibold text-[#141122]">{category}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">{skills}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Projects */}
            <div className="mt-7">
              <h4 className="font-display text-xs font-bold tracking-wider text-slate-500 uppercase">
                Projects
              </h4>
              <div className="mt-3 space-y-3.5">
                {PROJECTS.map((project) => (
                  <div key={project.id}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-[#141122]">{project.title}</p>
                      <span className="font-mono text-[11px] text-violet-700">
                        {project.technologies.join(' · ')}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Areas of Technical Interest */}
            <div className="mt-7 border-t border-slate-200 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Areas of Technical Interest
                </h4>
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                  <FileText className="h-3 w-3" aria-hidden="true" />
                  <span>PDF formatted for A4 print</span>
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                {FOCUS_AREAS.map((area) => area.title).join(' · ')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
