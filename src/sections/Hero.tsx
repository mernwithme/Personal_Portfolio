import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Code2, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';
import { ResumeButton } from '../components/ResumeButton';
import { personalInfo } from '../data/portfolio';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-editorial-grid"
    >
      {/* Subtle radial wash so grid stays refined and never noisy */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 22% 20%, transparent 0%, var(--bg-canvas) 75%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column */}
          <motion.div
            className="md:col-span-7 space-y-6"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <span className="h-2 w-2 rounded-xs bg-[var(--accent)]" />
                {personalInfo.heroRole}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5" />
                {personalInfo.location}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.06]">
                {personalInfo.displayName}
              </h1>
              <p className="font-display text-lg sm:text-xl font-medium text-[var(--accent)]">
                {personalInfo.title}
              </p>
            </div>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              {personalInfo.positioning}
            </p>

            {/* Primary CTA row — crisp rectangular architectural buttons (no pill buttons) */}
            <div className="flex flex-wrap items-start gap-3 pt-2">
              <a
                href="#projects"
                className="hover-btn inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)]"
              >
                <span>View My Work</span>
                <ArrowDownRight className="h-4 w-4 hover-icon-shift" />
              </a>

              <ResumeButton variant="secondary" />

              <a
                href="#contact"
                className="hover-btn inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Coding & Social Profiles */}
            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                Profiles
              </span>
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-link inline-flex items-center gap-1.5 text-[var(--text-secondary)]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub (@mernwithme)</span>
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-link inline-flex items-center gap-1.5 text-[var(--text-secondary)]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-link inline-flex items-center gap-1.5 text-[var(--text-secondary)]"
              >
                <Code2 className="h-4 w-4" />
                <span>LeetCode (@mernX)</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Personal Professional Profile Portrait */}
          <motion.div
            className="md:col-span-5 flex justify-center md:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-[240px] h-[240px] sm:w-[260px] sm:h-[260px] md:w-[290px] md:h-[290px] lg:w-[360px] lg:h-[360px] xl:w-[380px] xl:h-[380px] aspect-square rounded-full border border-[#D8D6CF] dark:border-[#2E3138] p-0 shadow-[0_4px_16px_rgba(0,0,0,0.05)] overflow-hidden bg-[#FFFFFF] transition-colors duration-200 hover:border-[#2563EB]/50">
              <div className="h-full w-full rounded-full overflow-hidden border-2 border-[#FFFFFF] dark:border-[#181A1D]">
                <img
                  src={profilePhoto}
                  alt="Nithish Kumar T — MERN Stack Developer"
                  width={380}
                  height={380}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full rounded-full object-cover object-center"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
