import { Reveal, SectionHeader } from '../components/MotionPrimitives';
import { aboutContent, personalInfo } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="About Me"
            title="Full-Stack Engineering Mindset"
            subtitle={aboutContent.lead}
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <Reveal className="lg:col-span-7 space-y-5">
            {aboutContent.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base sm:text-[17px] text-[var(--text-secondary)] leading-[1.75]"
              >
                {paragraph}
              </p>
            ))}

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] block">
                  Base Location
                </span>
                <p className="font-display text-sm font-semibold text-[var(--text-primary)] mt-1">
                  {personalInfo.location}
                </p>
              </div>
              <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] block">
                  Recent Experience
                </span>
                <p className="font-display text-sm font-semibold text-[var(--text-primary)] mt-1">
                  MERN Stack Intern · Artifia Tech
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 space-y-4">
            {aboutContent.pillars.map((pillar, index) => (
              <div
                key={pillar.label}
                className="hover-card rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {pillar.label}
                  </h3>
                  <span className="font-mono text-xs text-[var(--accent)]">
                    0{index + 1}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
