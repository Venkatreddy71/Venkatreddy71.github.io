import { ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/projects';
import { GitHubIcon } from '../components/BrandIcons';
import { ProjectPreview } from '../components/ProjectPreview';
import { Reveal } from '../components/Reveal';

interface ProjectsSectionProps {
  onSelectCaseStudy: (project: ProjectCaseStudy) => void;
}

export function ProjectsSection({ onSelectCaseStudy }: ProjectsSectionProps) {
  const flagship = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                Selected Work
              </p>
              <h2
                id="projects-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
              >
                Featured Engineering Projects
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              Full-stack applications, applied AI agents, and relational data pipelines with detailed technical case
              studies.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 space-y-6">
          {/* Flagship Showcase: PeoplePay360 (Largest Card) */}
          {flagship && (
            <Reveal delay={0.05}>
              <article className="surface-card group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)] sm:p-8">
                <div className="flex flex-col gap-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[var(--accent-primary-soft)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                          Flagship Project · 01
                        </span>
                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                          {flagship.category}
                        </span>
                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                          {flagship.timeline}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                        {flagship.name}
                      </h3>
                      <p className="text-sm font-medium text-[var(--accent-secondary)]">{flagship.tagline}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={flagship.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => onSelectCaseStudy(flagship)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--cta-border)] bg-[var(--cta-bg)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--cta-bg-hover)]"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <p className="max-w-4xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                    {flagship.shortDescription}
                  </p>

                  {/* Large Architectural Preview */}
                  <ProjectPreview project={flagship} featuredLarge />

                  {/* Highlights + Stack */}
                  <div className="grid gap-6 border-t border-[var(--border-subtle)] pt-5 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                      <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        Key Capabilities
                      </h4>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {flagship.verifiedHighlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]"
                              aria-hidden="true"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-5">
                      <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        Tech Stack
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {flagship.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* Projects 2, 3, 4 */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {secondaryProjects.map((project, idx) => {
              const isSecond = idx === 0;
              return (
                <Reveal
                  key={project.slug}
                  delay={0.08 + idx * 0.05}
                  className={isSecond ? 'lg:col-span-12' : 'lg:col-span-6'}
                >
                  <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--accent-secondary-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-secondary)]">
                              0{project.rank} · {project.category}
                            </span>
                            <span className="font-mono text-[11px] text-[var(--text-muted)]">
                              {project.timeline}
                            </span>
                          </div>
                          <h3 className="mt-2.5 text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                            {project.name}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-[var(--accent-primary)]">{project.tagline}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>

                          {project.liveDemoUrl && (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--accent-secondary)] transition hover:border-[var(--accent-secondary)]"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Live Demo</span>
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => onSelectCaseStudy(project)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--cta-border)] bg-[var(--cta-bg)] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[var(--cta-bg-hover)]"
                          >
                            <span>View Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.shortDescription}
                      </p>

                      <ProjectPreview project={project} featuredLarge={isSecond} />

                      <div>
                        <h4 className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                          Key Capabilities
                        </h4>
                        <ul className={`mt-2.5 grid gap-1.5 ${isSecond ? 'sm:grid-cols-2' : ''}`}>
                          {project.verifiedHighlights.slice(0, isSecond ? 6 : 4).map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-secondary)]"
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-primary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
