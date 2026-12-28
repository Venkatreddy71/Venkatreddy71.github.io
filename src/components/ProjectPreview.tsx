import { ArrowRight, GitBranch, Layers } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/projects';

interface ProjectPreviewProps {
  project: ProjectCaseStudy;
  featuredLarge?: boolean;
}

export function ProjectPreview({ project, featuredLarge = false }: ProjectPreviewProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:p-5">
      {/* Subtle architectural grid overlay */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
            <Layers className="h-3 w-3 text-[var(--accent-primary)]" aria-hidden="true" />
            System Architecture
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
            <GitBranch className="h-3 w-3" aria-hidden="true" />
            {project.collaborationBadge}
          </span>
        </div>

        {/* Visual Architecture Flow Preview */}
        <div
          className={`grid gap-2.5 ${
            featuredLarge
              ? 'grid-cols-1 sm:grid-cols-3 lg:grid-cols-5'
              : 'grid-cols-1 sm:grid-cols-2'
          }`}
        >
          {project.architectureNodes.slice(0, featuredLarge ? 5 : 4).map((node, idx, arr) => (
            <div
              key={node.id}
              className="group relative flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 p-3 transition hover:border-[var(--accent-primary)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                    0{idx + 1} · {node.layer}
                  </span>
                  {idx < arr.length - 1 && (
                    <ArrowRight
                      className="hidden h-3 w-3 text-[var(--text-muted)] sm:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="mt-1.5 text-xs font-semibold text-[var(--text-primary)]">{node.label}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-secondary)]">{node.sublabel}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Architecture Key Specs */}
        <div className="grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-3 sm:grid-cols-4">
          {project.previewSummaryMetrics.map((metric) => (
            <div key={metric.label} className="rounded-lg bg-[var(--bg-surface)]/80 px-2.5 py-2">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {metric.label}
              </div>
              <div className="mt-0.5 text-xs font-semibold text-[var(--text-primary)]">{metric.value}</div>
            </div>
          ))}
        </div>

        <p className="text-xs text-[var(--text-muted)]">{project.previewCaption}</p>
      </div>
    </div>
  );
}
