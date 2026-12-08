import { useEffect } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';
import type { FeaturedProject } from '../types/portfolio';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              {project.index} · {project.category}
            </span>
            <h3
              id="project-modal-title"
              className="font-display text-2xl font-semibold text-[var(--text-primary)] mt-1"
            >
              {project.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-6">
          <ProjectPreview variant={project.previewVariant} />

          {/* Problem & Impact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Problem Statement
              </h4>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Why It Matters
              </h4>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.whyItMatters}
              </p>
            </div>
          </div>

          {/* Workflow */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-2">
              End-to-End Application Workflow
            </h4>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {project.workflow}
            </p>
          </div>

          {/* Frontend & Backend Architecture */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Frontend Architecture
              </h4>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.frontendArch}
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                Backend Architecture
              </h4>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.backendArch}
              </p>
            </div>
          </div>

          {/* API Endpoints & Database Models */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-2">
                REST API Endpoints
              </h4>
              <ul className="space-y-1.5">
                {project.apiEndpoints.map((endpoint) => (
                  <li
                    key={endpoint}
                    className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--text-primary)]"
                  >
                    {endpoint}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-2">
                Database Models &amp; Auth
              </h4>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {project.databaseModels.map((model) => (
                  <span
                    key={model}
                    className="px-2 py-0.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-[11px] text-[var(--accent)]"
                  >
                    {model}
                  </span>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.authAndSecurity}
              </p>
            </div>
          </div>

          {/* Challenges Solved */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Engineering Challenges &amp; Solutions
            </h4>
            <ul className="space-y-2">
              {project.challengesSolved.map((challenge) => (
                <li
                  key={challenge}
                  className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-xs bg-[var(--accent)] shrink-0" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Testing & Individual Contribution */}
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 p-4 space-y-3">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-1">
                Testing &amp; Validation
              </h4>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.testing}
              </p>
            </div>
            <div className="pt-2 border-t border-[var(--border-subtle)]">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-1">
                My Individual Contribution
              </h4>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.contribution}
              </p>
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="hover-chip px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-xs text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-btn inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Github className="h-4 w-4" />
              View Repository
            </a>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-btn inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[var(--accent)] text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
            >
              <ExternalLink className="h-4 w-4 hover-icon-shift" />
              Open Live Demo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
