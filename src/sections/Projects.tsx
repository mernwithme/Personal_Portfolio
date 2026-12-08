import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { Reveal, SectionHeader } from '../components/MotionPrimitives';
import { ProjectModal } from '../components/ProjectModal';
import { ProjectPreview } from '../components/ProjectPreview';
import { featuredProjects } from '../data/portfolio';
import type { FeaturedProject } from '../types/portfolio';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);

  return (
    <section id="projects" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Selected Engineering Work"
            title="Deployed Full-Stack Projects"
            subtitle="Three production-deployed MERN systems with documented architecture, REST APIs, database schemas, security controls, and automated tests."
          />
        </Reveal>

        <div className="space-y-8">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05}>
              <article className="hover-card group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Architecture Summary + Database/Testing Highlights */}
                  <div className="lg:col-span-5 space-y-4">
                    <ProjectPreview variant={project.previewVariant} />

                    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 space-y-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                        Database Models
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.databaseModels.map((model) => (
                          <span
                            key={model}
                            className="px-2 py-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-[11px] text-[var(--text-primary)]"
                          >
                            {model}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block mb-1">
                        Testing &amp; Validation
                      </span>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {project.testing}
                      </p>
                    </div>
                  </div>

                  {/* Right: Problem, Engineering Depth, Challenge Solved, Links */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                        {project.index} · {project.category}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] mt-1">
                        {project.name}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                        <strong className="font-medium text-[var(--text-primary)]">Problem:</strong>{' '}
                        {project.problem}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                      <div>
                        <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                          Key Capabilities
                        </h4>
                        <ul className="space-y-1.5">
                          {project.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-xs bg-[var(--accent)] shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                            Engineering Challenge Solved
                          </h4>
                          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                            {project.challengesSolved[0]}
                          </p>
                        </div>

                        <div>
                          <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                            My Contribution
                          </h4>
                          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                            {project.contribution}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="hover-chip px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-xs text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="hover-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                      >
                        <span>Full Architecture &amp; API Spec</span>
                        <ArrowUpRight className="h-3.5 w-3.5 hover-icon-shift" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub Repo</span>
                      </a>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[var(--accent)] text-xs sm:text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5 hover-icon-shift" />
                        <span>Live Demo</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
