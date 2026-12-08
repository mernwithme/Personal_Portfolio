import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { Reveal, SectionHeader } from '../components/MotionPrimitives';
import { education, experiences } from '../data/portfolio';

export function ExperienceEducation() {
  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Background"
            title="Experience & Education"
            subtitle="Practical internship experience building MERN features alongside undergraduate training in Information Technology."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Experience Timeline */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-6">
              <Briefcase className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Internship Experience</span>
            </div>

            <div className="relative pl-6 border-l border-[var(--border-strong)] space-y-8">
              {experiences.map((exp) => (
                <Reveal key={exp.id}>
                  <article className="hover-card relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
                    <span
                      className="absolute -left-[31px] top-7 h-3 w-3 rounded-xs border-2 border-[var(--accent)] bg-[var(--bg-canvas)]"
                      aria-hidden="true"
                    />

                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-[var(--accent)] mt-0.5">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] shrink-0">
                        <Calendar className="h-3.5 w-3.5" />
                        {exp.period}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-xs bg-[var(--accent)] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="hover-chip px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-xs text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-6">
              <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Education</span>
            </div>

            <div className="space-y-6">
              {education.map((edu) => (
                <Reveal key={edu.degree} delay={0.06}>
                  <article className="hover-card rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
                    <div className="pb-4 border-b border-[var(--border-subtle)]">
                      <span className="font-mono text-xs text-[var(--accent)]">
                        {edu.period}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] mt-1">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] mt-1">
                        {edu.institution}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                          Academic Score
                        </span>
                        <span className="font-display text-base font-semibold text-[var(--text-primary)] mt-0.5 block">
                          CGPA {edu.cgpa}
                        </span>
                      </div>
                      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)] block">
                          Location
                        </span>
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-primary)] mt-0.5">
                          <MapPin className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
                          {edu.location}
                        </span>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
