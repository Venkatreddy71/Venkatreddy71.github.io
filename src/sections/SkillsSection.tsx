import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Layout,
  Server,
  Sparkles,
  Terminal,
  Binary,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { LEARNING_INTERESTS, SKILL_CATEGORIES, type SkillCategory } from '../data/skills';
import { GitHubIcon } from '../components/BrandIcons';
import { Reveal } from '../components/Reveal';

interface SkillsSectionProps {
  onJumpToProject: (slug: string) => void;
}

function CategoryIcon({ name }: { name: SkillCategory['iconName'] }) {
  const cls = 'h-4 w-4 text-[var(--accent-primary)]';
  switch (name) {
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'layout':
      return <Layout className={cls} aria-hidden="true" />;
    case 'server':
      return <Server className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
  }
}

export function SkillsSection({ onJumpToProject }: SkillsSectionProps) {
  const { problemSolving } = PROFILE;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-t border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                Technical Skills
              </p>
              <h2
                id="skills-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
              >
                Core Stack &amp; Engineering Foundations
              </h2>
            </div>
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              Technologies applied across full-stack applications, AI workflows, data pipelines, and computer science
              coursework.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delay={0.04 * idx}>
              <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-5 hover:border-[var(--border-strong)]">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                      <CategoryIcon name={category.iconName} />
                    </span>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">{category.title}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">{category.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill) =>
                      skill.projectRef ? (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => onJumpToProject(skill.projectRef!.slug)}
                          title={`View ${skill.projectRef.label} case study`}
                          className="group inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-soft)]"
                        >
                          <span>{skill.name}</span>
                          <ArrowUpRight
                            className="h-3 w-3 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                        </button>
                      ) : (
                        <span
                          key={skill.name}
                          className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                        >
                          {skill.name}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}

          {/* Integrated Compact Problem Solving Card (completes 2-col / 3-col grid evenly with 8 items -> wait: 7 + 1 = 8! Let's span lg:col-span-2 so row 3 fills all 3 columns!) */}
          <Reveal delay={0.28} className="sm:col-span-2 lg:col-span-2">
            <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-5 hover:border-[var(--border-strong)]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--accent-secondary-soft)]">
                      <Binary className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">{problemSolving.title}</h3>
                  </div>
                  <p className="mt-2 max-w-lg text-xs leading-relaxed text-[var(--text-secondary)]">
                    {problemSolving.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {problemSolving.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0 sm:pt-1">
                  <a
                    href={problemSolving.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>DSA Repository</span>
                  </a>
                  <a
                    href={problemSolving.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>LeetCode</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Distinct Exploring Strip */}
        <Reveal delay={0.12}>
          <div className="mt-6 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-elevated)]/60 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Currently Exploring</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {LEARNING_INTERESTS.map((topic) => (
                <span
                  key={topic}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs text-[var(--text-secondary)]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
