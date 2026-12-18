import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

export const ProjectsSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const featuredProject = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);

  return (
    <section id="projects" className="border-b border-white/8 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-medium text-violet-300">Selected Work</p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Projects &amp; Applications
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
            Academic and applied software builds spanning natural language processing, AI-assisted e-commerce, and web-based assessment systems.
          </p>
        </div>

        {/* Asymmetric Bento Grid: Featured wide card + 2-column row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Featured Project 1 */}
          {featuredProject && (
            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="glass-surface group grid grid-cols-1 overflow-hidden rounded-2xl transition-colors duration-150 hover:border-violet-400/35 lg:col-span-2 lg:grid-cols-12"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#120F1D] lg:col-span-6 lg:aspect-auto lg:min-h-[340px]">
                <SafeImage
                  src={featuredProject.imageUrl}
                  alt={featuredProject.imageAlt}
                  fallbackLabel={featuredProject.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09090D]/60 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <p className="text-xs font-medium text-emerald-300">
                    Featured Project · {featuredProject.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {featuredProject.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    {featuredProject.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-sm text-slate-300">
                    {featuredProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-400" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/8 pt-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-300">
                    {featuredProject.technologies.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-slate-500">
                            ·
                          </span>
                        )}
                        <span>{tech}</span>
                      </React.Fragment>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(featuredProject)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-violet-500"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {featuredProject.githubUrl && (
                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          {/* Secondary Projects 2 & 3 */}
          {secondaryProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: (index + 1) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-surface group flex flex-col overflow-hidden rounded-2xl transition-colors duration-150 hover:border-emerald-400/35"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#120F1D]">
                <SafeImage
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  fallbackLabel={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09090D]/70 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-violet-300">
                    {project.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/8 pt-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-300">
                    {project.technologies.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-slate-500">
                            ·
                          </span>
                        )}
                        <span>{tech}</span>
                      </React.Fragment>
                    ))}
                  </div>
                  {project.technologyNote && (
                    <p className="mt-1 text-[11px] text-slate-400">
                      {project.technologyNote}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-violet-500"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#120F1D] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#09090D]/80 text-white transition-colors hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-[#0B0912]">
                <SafeImage
                  src={selectedProject.imageUrl}
                  alt={selectedProject.imageAlt}
                  fallbackLabel={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-medium text-emerald-300">
                  {selectedProject.subtitle}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                  {selectedProject.description}
                </p>

                <div className="mt-6">
                  <h4 className="text-xs font-semibold tracking-wide text-slate-400">
                    Key Capabilities
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    {selectedProject.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs font-medium text-slate-400">
                    Confirmed Technologies &amp; Scope
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-violet-200">
                    {selectedProject.technologies.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-slate-500">
                            ·
                          </span>
                        )}
                        <span>{tech}</span>
                      </React.Fragment>
                    ))}
                  </div>
                  {selectedProject.technologyNote && (
                    <p className="mt-1 text-xs text-slate-400">
                      {selectedProject.technologyNote}
                    </p>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>View on GitHub</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="inline-flex min-h-[42px] items-center rounded-lg bg-violet-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-violet-500"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
