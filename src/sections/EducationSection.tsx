import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Reveal } from '../components/Reveal';

gsap.registerPlugin(ScrollTrigger);

export function EducationSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !timelineRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 78%',
            end: 'bottom 68%',
            scrub: 0.4,
          },
        }
      );
    }, timelineRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">Education</p>
            <h2
              id="education-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
            >
              Academic Timeline
            </h2>
          </div>
        </Reveal>

        <div ref={timelineRef} className="relative mt-10 pl-6 sm:pl-10">
          {/* Base timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[1.5px] bg-[var(--border-subtle)] sm:left-3.5"
          />
          {/* Scroll-driven active progress rail */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-[1.5px] origin-top sm:left-3.5"
            style={{
              background: 'linear-gradient(180deg, var(--accent-primary), var(--accent-secondary))',
              transform: reducedMotion ? 'scaleY(1)' : undefined,
            }}
          />

          <div className="space-y-6">
            {PROFILE.education.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.06}>
                <div className="relative">
                  {/* Timeline node dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--bg-base)] sm:-left-[32px] ${
                      idx === 0 ? 'bg-[var(--accent-primary)]' : 'bg-[var(--accent-secondary)]'
                    }`}
                  />

                  <div className="surface-card rounded-2xl p-6">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)]">
                            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                            {edu.period}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                            <MapPin className="h-3 w-3" aria-hidden="true" />
                            {edu.location}
                          </span>
                        </div>
                        <h3 className="mt-2 text-lg font-bold text-[var(--text-primary)]">{edu.degree}</h3>
                        {edu.specialization && (
                          <p className="text-sm font-medium text-[var(--accent-secondary)]">{edu.specialization}</p>
                        )}
                        <p className="mt-1 text-sm text-[var(--text-secondary)]">{edu.institution}</p>
                      </div>

                      <div className="shrink-0 self-start rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-right">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          {edu.gradeLabel}
                        </div>
                        <div className="font-mono text-base font-bold text-[var(--text-primary)]">
                          {edu.gradeValue}
                        </div>
                      </div>
                    </div>

                    {edu.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1.5 text-sm text-[var(--text-secondary)]">
                        {edu.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {edu.coursework && (
                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-3">
                        {edu.coursework.map((cw) => (
                          <span
                            key={cw}
                            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] text-[var(--text-secondary)]"
                          >
                            {cw}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
