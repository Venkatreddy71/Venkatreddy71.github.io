import { MapPin } from 'lucide-react';
import venkatPortrait from '../assets/venkat-portrait.webp';
import { PROFILE } from '../data/profile';
import { Reveal } from '../components/Reveal';

export function AboutSection() {
  const btech = PROFILE.education[0];

  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2
              id="about-heading"
              className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              About Me
            </h2>
            <p className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
              <MapPin className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-10 lg:gap-12">
          {/* Left Column: Authentic Portrait Frame */}
          <div className="min-w-0 md:col-span-5 lg:col-span-4">
            <Reveal delay={0.05}>
              <div className="relative mx-auto w-full max-w-[240px] sm:max-w-[270px] md:mx-0 md:max-w-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-3xl opacity-75 blur-2xl"
                  style={{
                    background:
                      'radial-gradient(circle at 40% 30%, var(--accent-primary-soft), var(--accent-secondary-soft) 55%, transparent 80%)',
                  }}
                />
                <figure className="surface-card relative overflow-hidden rounded-2xl p-2 shadow-lg">
                  <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-zinc-100">
                    <img
                      src={venkatPortrait}
                      alt="Venkat Marthala"
                      width={640}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full object-cover object-top"
                    />
                  </div>
                </figure>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Introduction, Academics, Interests & Objective */}
          <div className="min-w-0 md:col-span-7 lg:col-span-8">
            <Reveal delay={0.08}>
              <div className="space-y-6">
                <div className="space-y-3.5 text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {PROFILE.aboutSummary.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-6 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                      Academic Background
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[var(--text-primary)]">
                      {btech.degree}
                    </p>
                    {btech.specialization && (
                      <p className="mt-0.5 text-sm text-[var(--accent-secondary)]">{btech.specialization}</p>
                    )}
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{btech.institution}</p>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      2023–2027 · CGPA {btech.gradeValue}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                      Hackathon & Leadership
                    </h3>
                    <ul className="mt-2 space-y-2.5 text-sm text-[var(--text-secondary)]">
                      {PROFILE.achievements.map((item) => (
                        <li key={item.id}>
                          <span className="font-medium text-[var(--text-primary)]">{item.title}</span>
                          <span className="block text-xs leading-relaxed text-[var(--text-secondary)]">
                            {item.summary}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-4 border-t border-[var(--border-subtle)] pt-5">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                      Career Objective
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {PROFILE.careerObjective}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                      Engineering Interests
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {PROFILE.careerInterests.map((interest) => (
                        <span
                          key={interest}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
