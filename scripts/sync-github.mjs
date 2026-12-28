import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(ROOT_DIR, 'src', 'data', 'github.json');

const USERNAME = 'Venkatreddy71';

// Repositories excluded from activity summary / language composition because they are empty,
// profile/site meta configs, or do not contain commits authored by the account owner.
const EXCLUDED_REPOS = new Set([
  'iov-blockchain',
  'coding-solutions-to-github',
  'my-project',
  'Venkatreddy71',
]);

// Languages generated from vendored/config/boilerplate artifacts that should not skew composition.
const IGNORED_LANGUAGES = new Set(['Shell', 'Batchfile', 'PowerShell']);

const headers = {
  'User-Agent': 'VenkatMarthalaPortfolioSync/1.0',
  Accept: 'application/vnd.github+json',
};

if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchJson(url) {
  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`GitHub API ${response.status} for ${url}`);
  }
  return response.json();
}

async function run() {
  try {
    console.log(`[sync-github] Fetching public metadata for ${USERNAME}...`);
    const user = await fetchJson(`https://api.github.com/users/${USERNAME}`);
    const rawRepos = await fetchJson(
      `https://api.github.com/users/${USERNAME}/repos?per_page=100&type=owner&sort=pushed`
    );

    const activeRepos = rawRepos.filter(
      (repo) => !repo.fork && !repo.archived && repo.size > 0 && !EXCLUDED_REPOS.has(repo.name)
    );

    const languageBytes = {};
    const summarizedRepos = [];

    for (const repo of activeRepos) {
      let languages = {};
      try {
        languages = await fetchJson(repo.languages_url);
      } catch (err) {
        console.warn(`[sync-github] Language fetch skipped for ${repo.name}: ${err.message}`);
      }

      const filteredLanguages = Object.entries(languages).filter(
        ([lang, bytes]) => !IGNORED_LANGUAGES.has(lang) && typeof bytes === 'number' && bytes > 0
      );

      for (const [lang, bytes] of filteredLanguages) {
        languageBytes[lang] = (languageBytes[lang] || 0) + bytes;
      }

      summarizedRepos.push({
        name: repo.name,
        htmlUrl: repo.html_url,
        description: repo.description || null,
        primaryLanguage: repo.language || null,
        pushedAt: repo.pushed_at,
        createdAt: repo.created_at,
        sizeKb: repo.size,
        stargazersCount: repo.stargazers_count,
        forksCount: repo.forks_count,
        topics: Array.isArray(repo.topics) ? repo.topics : [],
        languages: Object.fromEntries(filteredLanguages),
      });
    }

    const totalBytes = Object.values(languageBytes).reduce((acc, b) => acc + b, 0);
    const languageComposition = Object.entries(languageBytes)
      .sort((a, b) => b[1] - a[1])
      .map(([language, bytes]) => ({
        language,
        bytes,
        sharePercent: totalBytes > 0 ? Number(((bytes / totalBytes) * 100).toFixed(1)) : 0,
      }));

    const payload = {
      syncedAt: new Date().toISOString(),
      source: 'github-rest-api',
      username: user.login,
      profileUrl: user.html_url,
      publicReposTotal: user.public_repos,
      includedReposCount: summarizedRepos.length,
      excludedRepos: Array.from(EXCLUDED_REPOS),
      compositionNote:
        'Repository byte composition across non-empty, non-fork authored repositories (excludes empty repos and repositories with zero owner commits). Represents codebase composition, not skill proficiency.',
      languageComposition,
      repositories: summarizedRepos,
    };

    await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
    await fs.writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf-8');
    console.log(
      `[sync-github] Synced ${summarizedRepos.length} repositories -> ${path.relative(ROOT_DIR, OUTPUT_PATH)}`
    );
  } catch (error) {
    console.warn(`[sync-github] Sync failed, retaining cached github.json: ${error.message}`);
    try {
      await fs.access(OUTPUT_PATH);
    } catch {
      process.exitCode = 1;
    }
  }
}

run();
