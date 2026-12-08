import { personalInfo } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
            {personalInfo.name}
          </p>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            {personalInfo.title} · {personalInfo.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[var(--text-secondary)]">
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-link"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-link"
          >
            LinkedIn
          </a>
          <a
            href={personalInfo.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover-link"
          >
            LeetCode
          </a>
          <span className="font-mono text-[var(--text-muted)]">&copy; {year}</span>
        </div>
      </div>
    </footer>
  );
}
