import React, { useEffect, useState } from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  PROFICIENCY_LEVELS,
  ProficiencyLevel,
  SkillCategory,
  TECHNICAL_SKILLS,
} from '../data/portfolioData';

const STORAGE_KEY = 'madhu_portfolio_skill_levels_v1';

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'Programming',
  'Database Management',
  'Data Analytics',
  'Artificial Intelligence',
];

function getLevelSteps(level: ProficiencyLevel): number {
  switch (level) {
    case 'Exploring':
      return 1;
    case 'Foundational':
      return 2;
    case 'Intermediate':
      return 3;
    case 'Proficient':
      return 4;
  }
}

export const SkillsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');
  const [isEditing, setIsEditing] = useState(false);
  const [skillLevels, setSkillLevels] = useState<Record<string, ProficiencyLevel>>(() => {
    const defaults: Record<string, ProficiencyLevel> = {};
    for (const skill of TECHNICAL_SKILLS) {
      defaults[skill.id] = skill.defaultLevel;
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, unknown>;
        for (const skill of TECHNICAL_SKILLS) {
          const val = parsed[skill.id];
          if (
            typeof val === 'string' &&
            PROFICIENCY_LEVELS.includes(val as ProficiencyLevel)
          ) {
            defaults[skill.id] = val as ProficiencyLevel;
          }
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return defaults;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(skillLevels));
    } catch {
      // Ignore storage write errors
    }
  }, [skillLevels]);

  const handleUpdateLevel = (skillId: string, level: ProficiencyLevel) => {
    setSkillLevels((prev) => ({ ...prev, [skillId]: level }));
  };

  const handleResetDefaults = () => {
    const defaults: Record<string, ProficiencyLevel> = {};
    for (const skill of TECHNICAL_SKILLS) {
      defaults[skill.id] = skill.defaultLevel;
    }
    setSkillLevels(defaults);
  };

  const filteredSkills =
    selectedCategory === 'All'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-violet-300">Technical Stack</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Technical Skills &amp; Core Tools
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
              Organized across programming, databases, analytics, and artificial intelligence—with editable proficiency stages instead of arbitrary percentages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              aria-pressed={isEditing}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                isEditing
                  ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                  : 'border-white/12 bg-white/5 text-slate-200 hover:bg-white/10'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isEditing ? 'Done Updating' : 'Update Proficiency'}</span>
            </button>

            {isEditing && (
              <button
                type="button"
                onClick={handleResetDefaults}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/8 bg-[#120F1D]/80 p-1.5"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Interactive Skill Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredSkills.map((skill, index) => {
            const currentLevel = skillLevels[skill.id] ?? skill.defaultLevel;
            const activeSteps = getLevelSteps(currentLevel);

            return (
              <motion.div
                key={skill.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.03, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="glass-surface flex flex-col justify-between rounded-xl p-5 transition-colors duration-150 hover:border-violet-400/30"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-slate-400">{skill.category}</p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">
                        {skill.name}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-medium text-emerald-300 whitespace-nowrap shrink-0">
                      {currentLevel}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {skill.summary}
                  </p>
                </div>

                {/* 4-segment animated proficiency bar (non-percentage) */}
                <div className="mt-5">
                  <div
                    className="grid grid-cols-4 gap-1.5"
                    aria-label={`${skill.name} proficiency stage: ${currentLevel}`}
                  >
                    {[1, 2, 3, 4].map((step) => {
                      const filled = step <= activeSteps;
                      return (
                        <div
                          key={step}
                          className="h-1.5 overflow-hidden rounded-full bg-white/10"
                        >
                          <motion.div
                            initial={false}
                            animate={{
                              scaleX: filled ? 1 : 0,
                              opacity: filled ? 1 : 0.2,
                            }}
                            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                            style={{ transformOrigin: 'left' }}
                            className={`h-full w-full rounded-full ${
                              step <= 2 ? 'bg-violet-400' : 'bg-emerald-400'
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {isEditing && (
                    <div className="mt-3 grid grid-cols-4 gap-1">
                      {PROFICIENCY_LEVELS.map((level) => {
                        const selected = currentLevel === level;
                        return (
                          <button
                            key={level}
                            type="button"
                            onClick={() => handleUpdateLevel(skill.id, level)}
                            className={`rounded-md py-1 text-[11px] font-medium transition-colors ${
                              selected
                                ? 'bg-violet-500/30 text-white border border-violet-400/50'
                                : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200'
                            }`}
                          >
                            {level.slice(0, 5)}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
