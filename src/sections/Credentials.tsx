import { Award, Code2, ExternalLink } from 'lucide-react';
import { Reveal, SectionHeader } from '../components/MotionPrimitives';
import { certifications, codingProfile } from '../data/portfolio';

export function Credentials() {
  return (
    <section id="credentials" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Credentials & DSA"
            title="Cloud Fundamentals & Problem Solving"
            subtitle="Relevant cloud learning credentials and ongoing Data Structures & Algorithms practice in Java."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cloud Credential */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-4">
              <Award className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Cloud Certification</span>
            </div>

            {certifications.map((cert) => (
              <Reveal key={cert.title}>
                <article className="hover-card rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-[var(--accent)] font-medium mt-0.5">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="self-start px-3 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-xs font-medium text-[var(--text-primary)] shrink-0">
                      {cert.year}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {cert.focus}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Coding Profile & DSA */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-4">
              <Code2 className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Algorithmic Problem Solving</span>
            </div>

            <Reveal delay={0.05}>
              <a
                href={codingProfile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-card block rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 hover:border-[var(--accent)] group space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                      {codingProfile.platform}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] mt-1 group-hover:text-[var(--accent)] transition-colors">
                      {codingProfile.title}
                    </h3>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0 mt-1 transition-colors" />
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {codingProfile.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {codingProfile.topics.map((topic) => (
                    <span
                      key={topic}
                      className="hover-chip px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-xs text-[var(--text-primary)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
