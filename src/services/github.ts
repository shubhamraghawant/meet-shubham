import { z } from 'zod';
import { PROFILE } from '../data/profile';
import { safeText, sanitizeExternalUrl } from '../utils/security';

const GithubUserSchema = z.object({
  login: z.string(),
  avatar_url: z.string(),
  html_url: z.string(),
  public_repos: z.number().int().nonnegative(),
  followers: z.number().int().nonnegative(),
  following: z.number().int().nonnegative(),
  bio: z.string().nullable().optional(),
});

const GithubRepoSchema = z.object({
  name: z.string(),
  description: z.string().nullable(),
  language: z.string().nullable(),
  stargazers_count: z.number().int().nonnegative(),
  forks_count: z.number().int().nonnegative(),
  html_url: z.string(),
  homepage: z.string().nullable(),
  updated_at: z.string(),
  fork: z.boolean(),
});

export interface GitHubRepoSummary {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  url: string;
  homepage: string | null;
  updatedAt: string;
}

export interface GitHubSnapshot {
  login: string;
  avatarUrl: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  totalStars: number;
  topLanguages: { name: string; count: number }[];
  repos: GitHubRepoSummary[];
  source: 'live' | 'fallback';
  fetchedAt: string;
}

const CACHE_KEY = 'meet_shubham_github_snapshot_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

export const FALLBACK_GITHUB_SNAPSHOT: GitHubSnapshot = {
  login: PROFILE.githubUsername,
  avatarUrl: PROFILE.avatarUrl,
  profileUrl: 'https://github.com/shubhamraghawant',
  publicRepos: 9,
  followers: 0,
  totalStars: 0,
  topLanguages: [
    { name: 'Java', count: 4 },
    { name: 'JavaScript', count: 2 },
    { name: 'TypeScript', count: 1 },
    { name: 'HTML', count: 1 },
  ],
  repos: [
    {
      name: 'folio',
      description: 'Personal portfolio website',
      language: 'HTML',
      stars: 0,
      forks: 0,
      url: 'https://github.com/shubhamraghawant/folio',
      homepage: null,
      updatedAt: '2026-11-22T14:24:26Z',
    },
    {
      name: 'vidyasphere',
      description: 'Vidyasphere school management system',
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/shubhamraghawant/vidyasphere',
      homepage: null,
      updatedAt: '2026-11-22T14:24:13Z',
    },
    {
      name: 'feelgood-productivity',
      description:
        'A minimal, playful, pastel-themed productivity app inspired by Ali Abdaal with unique calendar, reminders, water tracker, and daily tips.',
      language: 'TypeScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/shubhamraghawant/feelgood-productivity',
      homepage: 'https://shubhamraghawant.github.io/feelgood-productivity/',
      updatedAt: '2026-11-17T11:39:55Z',
    },
    {
      name: 'rentflow',
      description:
        'Minimal modern Rent & Electricity Bill notification platform for landlords & tenants with WhatsApp and SMS dispatch',
      language: 'JavaScript',
      stars: 0,
      forks: 0,
      url: 'https://github.com/shubhamraghawant/rentflow',
      homepage: 'https://shubhamraghawant.github.io/rentflow/',
      updatedAt: '2026-11-10T13:09:23Z',
    },
    {
      name: 'taskpulse',
      description:
        'Distributed task scheduling and worker coordination engine built with Java 21, Spring Boot 3, PostgreSQL and Docker',
      language: 'Java',
      stars: 0,
      forks: 0,
      url: 'https://github.com/shubhamraghawant/taskpulse',
      homepage: null,
      updatedAt: '2026-10-31T05:02:10Z',
    },
    {
      name: 'smarthire',
      description:
        'AI-powered full-stack job application tracker with Spring Boot REST API, React frontend, and resume-JD match scoring',
      language: 'Java',
      stars: 0,
      forks: 0,
      url: 'https://github.com/shubhamraghawant/smarthire',
      homepage: null,
      updatedAt: '2026-10-30T12:33:48Z',
    },
    {
      name: 'loglens',
      description:
        'Distributed log aggregation and alerting platform built with Java 21, Spring Boot, Apache Kafka and PostgreSQL',
      language: 'Java',
      stars: 0,
      forks: 0,
      url: 'https://github.com/shubhamraghawant/loglens',
      homepage: null,
      updatedAt: '2026-10-30T12:33:22Z',
    },
    {
      name: 'payflow',
      description:
        'Real-time payment processing microservices system with fraud detection, built with Java 21, Spring Boot 3, Apache Kafka and PostgreSQL',
      language: 'Java',
      stars: 0,
      forks: 0,
      url: 'https://github.com/shubhamraghawant/payflow',
      homepage: null,
      updatedAt: '2026-10-30T12:33:11Z',
    },
  ],
  source: 'fallback',
  fetchedAt: '2026-11-26T00:00:00Z',
};

function computeTopLanguages(repos: GitHubRepoSummary[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language || repo.language === 'Unknown') continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);
}

function readCachedSnapshot(): GitHubSnapshot | null {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt: number; data: GitHubSnapshot };
    if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCachedSnapshot(data: GitHubSnapshot): void {
  try {
    window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data }));
  } catch {
    // Ignore storage quota or private mode restrictions.
  }
}

export async function fetchGitHubSnapshot(signal?: AbortSignal): Promise<GitHubSnapshot> {
  if (typeof window !== 'undefined') {
    const cached = readCachedSnapshot();
    if (cached) return cached;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
        headers: { Accept: 'application/vnd.github+json' },
        signal,
      }),
      fetch(`https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`, {
        headers: { Accept: 'application/vnd.github+json' },
        signal,
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return FALLBACK_GITHUB_SNAPSHOT;
    }

    const userParsed = GithubUserSchema.safeParse(await userRes.json());
    const reposParsed = z.array(GithubRepoSchema).safeParse(await reposRes.json());

    if (!userParsed.success || !reposParsed.success) {
      return FALLBACK_GITHUB_SNAPSHOT;
    }

    const safeAvatar =
      sanitizeExternalUrl(userParsed.data.avatar_url) ?? FALLBACK_GITHUB_SNAPSHOT.avatarUrl;
    const safeProfileUrl =
      sanitizeExternalUrl(userParsed.data.html_url) ?? FALLBACK_GITHUB_SNAPSHOT.profileUrl;

    const repos: GitHubRepoSummary[] = reposParsed.data
      .filter((r) => !r.fork)
      .map((r) => ({
        name: safeText(r.name, 80),
        description: safeText(r.description, 220) || 'Engineering repository on GitHub',
        language: safeText(r.language, 40) || 'Unknown',
        stars: r.stargazers_count,
        forks: r.forks_count,
        url: sanitizeExternalUrl(r.html_url) ?? `https://github.com/${PROFILE.githubUsername}`,
        homepage: sanitizeExternalUrl(r.homepage),
        updatedAt: r.updated_at,
      }));

    const totalStars = repos.reduce((acc, item) => acc + item.stars, 0);
    const snapshot: GitHubSnapshot = {
      login: safeText(userParsed.data.login, 40),
      avatarUrl: safeAvatar,
      profileUrl: safeProfileUrl,
      publicRepos: userParsed.data.public_repos,
      followers: userParsed.data.followers,
      totalStars,
      topLanguages: computeTopLanguages(repos),
      repos,
      source: 'live',
      fetchedAt: new Date().toISOString(),
    };

    if (typeof window !== 'undefined') {
      writeCachedSnapshot(snapshot);
    }
    return snapshot;
  } catch {
    return FALLBACK_GITHUB_SNAPSHOT;
  }
}
