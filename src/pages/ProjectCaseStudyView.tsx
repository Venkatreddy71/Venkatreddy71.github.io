import {
  AlertTriangle,
  CheckCircle2,
  Database,
  ExternalLink,
  FileCode2,
  GitCommitHorizontal,
  Layers,
  Server,
  Monitor,
  Users,
  Wrench,
} from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import type { ProjectCaseStudy } from '../data/projects';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';

interface ProjectCaseStudyViewProps {
  project: ProjectCaseStudy;
}

export function ProjectCaseStudyView({ project }: ProjectCaseStudyViewProps) {
  const { caseStudy } = project;

  return (
    <article className="space-y-8">
      {/* Header */}
      <header className="space-y-4 border-b border-[var(--border-subtle)] pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--accent-primary-soft)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent-primary)]">
            {project.category}
          </span>
          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
            {project.timeline}
          </span>
          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
            {project.collaborationBadge}
          </span>
        </div>

        <div>
          <h2
            id={`case-study-title-${project.slug}`}
            className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            {project.name}
          </h2>
          <p className="mt-1.5 text-base font-medium text-[var(--accent-secondary)]">{project.tagline}</p>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.shortDescription}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Repo / Demo Status Note */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>View Source on GitHub</span>
          </a>

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--cta-border)] bg-[var(--cta-bg)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--cta-bg-hover)]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Open Live Demo</span>
            </a>
          )}

          {project.liveDemoNote && (
            <span className="text-xs text-[var(--text-muted)]">{project.liveDemoNote}</span>
          )}
        </div>
      </header>

      {/* Problem & Overview */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
            01 · Problem Statement
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {caseStudy.problemStatement}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
            02 · Project Overview
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">{caseStudy.overview}</p>
        </div>
      </section>

      {/* Interactive Architecture Diagram */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="mb-4 flex items-center gap-2">
          <Layers className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          <h3 className="text-base font-semibold text-[var(--text-primary)]">System Architecture & Data Flow</h3>
        </div>
        <ArchitectureDiagram
          projectName={project.name}
          nodes={project.architectureNodes}
          edges={project.architectureEdges}
        />
      </section>

      {/* Technical Implementation & Database */}
      <section className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 lg:col-span-2">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <Wrench className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>Technical Implementation</span>
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {caseStudy.technicalImplementation.map((item, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <Database className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
            <span>Database & State Design</span>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{caseStudy.databaseDesign}</p>
        </div>
      </section>

      {/* Backend & Frontend Responsibilities */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <Server className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>Backend Responsibilities</span>
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {caseStudy.backendResponsibilities.map((item, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <Monitor className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
            <span>Frontend Responsibilities</span>
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {caseStudy.frontendResponsibilities.map((item, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Engineering Decisions */}
      <section className="space-y-3">
        <h3 className="text-base font-semibold text-[var(--text-primary)]">Key Engineering Decisions</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {caseStudy.engineeringDecisions.map((dec) => (
            <div
              key={dec.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4"
            >
              <h4 className="text-sm font-semibold text-[var(--text-primary)]">{dec.title}</h4>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">{dec.decision}</p>
              <p className="mt-2.5 border-t border-[var(--border-subtle)] pt-2 text-xs leading-relaxed text-[var(--accent-secondary)]">
                Impact: {dec.impact}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Features vs Limitations */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <span>Implemented Features</span>
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {caseStudy.verifiedFeatures.map((feat, idx) => (
              <li key={idx} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <AlertTriangle className="h-4 w-4 text-amber-500" aria-hidden="true" />
            <span>Honest Limitations & Planned Improvements</span>
          </h3>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {caseStudy.limitationsAndImprovements.map((lim, idx) => (
              <li key={idx} className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>{lim}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contributions & Original Contributors */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">
            Individual Contributions & Repository Attribution
          </h3>
        </div>

        <div className="space-y-2">
          {caseStudy.individualContributions.map((item, idx) => (
            <p key={idx} className="text-sm leading-relaxed text-[var(--text-primary)]">
              {item}
            </p>
          ))}
        </div>

        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          {caseStudy.contributors.map((contributor) => (
            <div
              key={contributor.name}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                {contributor.github ? (
                  <a
                    href={contributor.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[var(--accent-primary)] hover:underline"
                  >
                    {contributor.name}
                  </a>
                ) : (
                  <span className="text-sm font-semibold text-[var(--text-primary)]">{contributor.name}</span>
                )}
                {typeof contributor.commits === 'number' && contributor.commits > 0 && (
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                    <GitCommitHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                    {contributor.commits} commits
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">{contributor.scope}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Source Evidence Files */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
          <FileCode2 className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
          <span>Key Modules &amp; Source Files</span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {caseStudy.inspectedFiles.map((file) => (
            <code
              key={file}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
            >
              {file}
            </code>
          ))}
        </div>
      </section>
    </article>
  );
}
