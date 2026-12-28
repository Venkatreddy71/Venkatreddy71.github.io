import { lazy, Suspense, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { Theme } from '../hooks/useTheme';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { MagneticButton } from '../components/MagneticButton';
import { HeroNetworkFallback } from '../components/HeroNetworkFallback';

const HeroNetwork3D = lazy(() => import('../components/HeroNetwork3D'));

interface HeroSectionProps {
  theme: Theme;
  onNavigateProjects: () => void;
}

export function HeroSection({ theme, onNavigateProjects }: HeroSectionProps) {
  const reducedMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 52, y: 42 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  const enterProps = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      aria-labelledby="hero-name"
      className="relative scroll-mt-20 overflow-hidden border-b border-[var(--border-subtle)]"
    >
      {/* Subtle architectural grid & pointer-responsive radial light */}
      <div aria-hidden="true" className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, var(--accent-primary-soft), transparent 68%)`,
        }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
        {/* Left: Primary Identity & Recruiter 10-Second Scan */}
        <div className="min-w-0 lg:col-span-7">
          <motion.div {...enterProps(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                {!reducedMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {PROFILE.availability.status}
            </span>
          </motion.div>

          <motion.div {...enterProps(0.06)} className="mt-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
              {PROFILE.roleLinePrimary} · {PROFILE.roleLineSecondary}
            </p>
            <h1
              id="hero-name"
              className="mt-3 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
            >
              {PROFILE.name}
            </h1>
            <p className="mt-3 text-xl font-medium tracking-tight text-[var(--text-primary)]/90 sm:text-2xl">
              {PROFILE.heroHeadline}
            </p>
          </motion.div>

          <motion.p
            {...enterProps(0.12)}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]"
          >
            {PROFILE.heroIntro}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div {...enterProps(0.18)} className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateProjects();
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--cta-border)] bg-[var(--cta-bg)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--cta-bg-hover)]"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={PROFILE.resume.url}
                download={PROFILE.resume.filename}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </MagneticButton>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (Venkatreddy71)"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              {PROFILE.links.linkedinVerified && PROFILE.links.linkedin && (
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Recruiter Quick Scan Strip */}
          <motion.dl
            {...enterProps(0.24)}
            className="mt-10 grid grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-3"
          >
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Degree</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                B.Tech CSE (Networks)
                <span className="mt-0.5 block text-xs font-normal text-[var(--text-secondary)]">Class of 2027</span>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Institute</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                KITS Warangal
                <span className="mt-0.5 block text-xs font-normal whitespace-nowrap text-[var(--text-secondary)]">
                  CGPA 8.15 / 10
                </span>
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Recognition</dt>
              <dd className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                Odoo Hackathon 2026
                <span className="mt-0.5 block text-xs font-normal text-[var(--text-secondary)]">Finalist</span>
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* Right: Interactive 3D Network Visualization */}
        <motion.div
          {...enterProps(0.14)}
          className="relative flex min-h-[290px] w-full min-w-0 items-center justify-center sm:min-h-[360px] lg:col-span-5 lg:min-h-[420px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, var(--accent-primary-soft) 0%, var(--accent-secondary-soft) 55%, transparent 76%)',
            }}
          />

          <div className="relative aspect-square w-full max-w-[290px] sm:max-w-[360px] lg:max-w-[420px]">
            <Suspense fallback={<HeroNetworkFallback reason="loading" />}>
              <HeroNetwork3D theme={theme} reducedMotion={reducedMotion} />
            </Suspense>
          </div>

          <div className="pointer-events-none absolute right-2 bottom-2 hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3 py-1 font-mono text-[11px] text-[var(--text-muted)] backdrop-blur-sm sm:block">
            Network Topology · Interactive
          </div>
        </motion.div>
      </div>
    </section>
  );
}
