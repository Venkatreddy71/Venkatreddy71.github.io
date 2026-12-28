import { ExternalLink, FolderGit2, GitBranch } from 'lucide-react';
import githubCache from '../data/github.json';
import { Reveal } from '../components/Reveal';

const FEATURED_REPOS = [
  {
    name: 'Peoplepay360',
    summary: 'MERN HR & payroll platform with contract overlap guards, RBAC & batch payruns.',
  },
  {
    name: 'EcoSphere',
    summary: 'Collaborative PostgreSQL/Prisma ESG workspace with Groq AI advisor & OCR.',
  },
  {
    name: 'paybridge',
    summary: 'Agentic cross-border FX & bank spread advisory built with Claude tool-calling.',
  },
  {
    name: 'retail-data-pipeline',
    summary: 'Python ETL cleaner, MySQL Star Schema, and Streamlit + Plotly analytics.',
  },
  {
    name: 'DSA',
    summary: 'Java data structures and algorithmic problem-solving practice archive.',
  },
];

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#818CF8',
  Python: '#38BDF8',
  CSS: '#A78BFA',
  Java: '#F59E0B',
  HTML: '#FB7185',
  EJS: '#34D399',
  Dockerfile: '#60A5FA',
};

function formatMonthYear(iso: string) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 7);
  }
}

export function GitHubActivitySection() {
  const repoMap = new Map(githubCache.repositories.map((r) => [r.name, r]));
  const displayRepos = FEATURED_REPOS.map((meta) => ({
    meta,
    data: repoMap.get(meta.name),
  })).filter((entry) => Boolean(entry.data));

  const topLanguages = githubCache.languageComposition.filter((item) => item.sharePercent >= 0.5);

  return (
    <section aria-labelledby="github-activity-heading" className="border-t border-[var(--border-subtle)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--accent-primary)]">
                Open Source &amp; GitHub
              </p>
              <h2
                id="github-activity-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
              >
                Repository Overview
              </h2>
            </div>

            <a
              href={githubCache.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
            >
              <GitBranch className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              <span>@{githubCache.username}</span>
              <ExternalLink className="h-3 w-3 text-[var(--text-muted)]" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Codebase Language Distribution */}
        <Reveal delay={0.05}>
          <div className="surface-card mt-8 rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                Repository Language Composition
              </h3>
              <span className="text-xs text-[var(--text-muted)]">
                Codebase share across active authored repositories
              </span>
            </div>

            <div
              className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]"
              role="img"
              aria-label="Repository language byte composition"
            >
              {topLanguages.map((lang) => (
                <div
                  key={lang.language}
                  style={{
                    width: `${Math.max(lang.sharePercent, 1.5)}%`,
                    backgroundColor: LANG_COLORS[lang.language] ?? '#71717A',
                  }}
                  title={`${lang.language}: ${lang.sharePercent}%`}
                />
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {topLanguages.map((lang) => (
                <div key={lang.language} className="flex items-center gap-2 text-xs">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: LANG_COLORS[lang.language] ?? '#71717A' }}
                  />
                  <span className="font-medium text-[var(--text-primary)]">{lang.language}</span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">{lang.sharePercent}%</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Clean 6-column grid where 2 flagship/core + 3 secondary align evenly (col-span-3 for first 2, col-span-2 for next 3) */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {displayRepos.map(({ meta, data }, idx) => {
            if (!data) return null;
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <Reveal key={meta.name} delay={0.04 * idx} className={spanClass}>
                <a
                  href={data.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card group flex h-full flex-col justify-between rounded-2xl p-5 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                        <FolderGit2 className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                        {data.name}
                      </span>
                      <ExternalLink
                        className="h-3.5 w-3.5 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">{meta.summary}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--text-muted)]">
                    <span className="font-mono text-[var(--accent-secondary)]">
                      {data.primaryLanguage ?? 'Mixed'}
                    </span>
                    <span>Updated {formatMonthYear(data.pushedAt)}</span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
