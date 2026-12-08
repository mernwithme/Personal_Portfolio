import { Reveal, SectionHeader } from '../components/MotionPrimitives';
import { skillGroups } from '../data/portfolio';

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Technical Skills"
            title="Core Stack & Fundamentals"
            subtitle="Technologies and computer science foundations applied across full-stack MERN applications, internship work, and verified projects."
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <Reveal key={group.id} delay={idx * 0.04}>
              <article className="hover-card h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--border-subtle)]">
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {group.category}
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {String(group.items.length).padStart(2, '0')}
                    </span>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                    {group.summary}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2" aria-label={group.category}>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="hover-chip px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-xs text-[var(--text-primary)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
