import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, ArrowUpRight, RefreshCw } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { SectionHeader } from './SectionHeader';

interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  created_at: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

interface GitHubEvent {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
}

const EXCLUDED_REPOS = new Set(['sak']);

function isExcludedRepoName(nameOrFull: string) {
  const short = nameOrFull.includes('/')
    ? nameOrFull.split('/').pop() ?? nameOrFull
    : nameOrFull;
  return EXCLUDED_REPOS.has(short.trim().toLowerCase());
}

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function formatMonthYear(iso: string) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function eventLabel(type: string) {
  switch (type) {
    case 'PushEvent':
      return 'Push';
    case 'CreateEvent':
      return 'Created';
    case 'WatchEvent':
      return 'Starred';
    case 'ForkEvent':
      return 'Forked';
    default:
      return 'Event';
  }
}

export function GitHubSection() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadGitHub = useCallback(async () => {
    setLoading(true);
    setError(null);
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 9000);

    try {
      const base = `https://api.github.com/users/${PROFILE.githubUsername}`;
      const [uRes, rRes, eRes] = await Promise.all([
        fetch(base, { signal: controller.signal }),
        fetch(`${base}/repos?per_page=30&sort=updated`, { signal: controller.signal }),
        fetch(`${base}/events/public?per_page=20`, { signal: controller.signal }),
      ]);

      if (!uRes.ok || !rRes.ok) {
        if (uRes.status === 403 || rRes.status === 403) {
          throw new Error('GitHub API rate limit reached. Open the profile directly instead.');
        }
        throw new Error('Unable to reach GitHub right now.');
      }

      const uData = (await uRes.json()) as GitHubUser;
      const rData = (await rRes.json()) as GitHubRepo[];
      const eData = eRes.ok ? ((await eRes.json()) as GitHubEvent[]) : [];

      setUser(uData);
      setRepos(rData.filter((r) => !isExcludedRepoName(r.name)));
      setEvents(eData.filter((e) => !isExcludedRepoName(e.repo?.name ?? '')).slice(0, 5));
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        setError('Request timed out. Please retry or visit GitHub directly.');
      } else {
        setError(err instanceof Error ? err.message : 'Unable to load GitHub data.');
      }
    } finally {
      window.clearTimeout(timer);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadGitHub();
  }, [loadGitHub]);

  return (
    <section id="github" className="bg-[#11110f] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          index="04"
          eyebrow="Open Source"
          title="GitHub"
          accentText="ledger."
          description="Live snapshot pulled directly from the GitHub REST API — displaying real profile info, repositories, and public events."
        />

        {loading && (
          <div className="mt-14 grid gap-8 lg:grid-cols-12" aria-busy="true">
            <div className="h-56 animate-pulse border border-[#f4f2eb]/10 bg-[#171714] lg:col-span-4" />
            <div className="h-56 animate-pulse border border-[#f4f2eb]/10 bg-[#171714] lg:col-span-8" />
          </div>
        )}

        {!loading && error && (
          <div className="mt-14 flex flex-col justify-between gap-6 border border-[#f4f2eb]/16 bg-[#0c0c0b] p-7 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#d4ff32]" />
              <div>
                <p className="font-display text-lg font-medium text-[#f4f2eb]">
                  Live GitHub feed unavailable
                </p>
                <p className="mt-1 text-sm text-[#98958b]">{error}</p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <button
                type="button"
                onClick={loadGitHub}
                className="inline-flex items-center gap-2 border border-[#f4f2eb]/20 px-4 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#f4f2eb] transition-colors hover:border-[#d4ff32] hover:text-[#d4ff32]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry
              </button>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="external"
                className="inline-flex items-center gap-2 bg-[#d4ff32] px-4 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0c0c0b]"
              >
                <span>Open GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        )}

        {!loading && !error && user && (
          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Profile Column */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4">
                <img
                  src={user.avatar_url}
                  alt={`${PROFILE.name} GitHub avatar`}
                  className="h-16 w-16 border border-[#f4f2eb]/16 object-cover grayscale-[40%]"
                  loading="lazy"
                />
                <div>
                  <h3 className="font-display text-xl font-medium text-[#f4f2eb]">
                    {user.name || PROFILE.name}
                  </h3>
                  <p className="font-mono-tech text-xs text-[#d4ff32]">@{user.login}</p>
                </div>
              </div>

              <dl className="mt-8 border-t border-[#f4f2eb]/12">
                <div className="flex items-baseline justify-between border-b border-[#f4f2eb]/10 py-3 font-mono-tech text-xs">
                  <dt className="uppercase tracking-[0.14em] text-[#66635b]">Showcased</dt>
                  <dd className="text-[#f4f2eb]">{repos.length} repo</dd>
                </div>
                <div className="flex items-baseline justify-between border-b border-[#f4f2eb]/10 py-3 font-mono-tech text-xs">
                  <dt className="uppercase tracking-[0.14em] text-[#66635b]">Followers</dt>
                  <dd className="text-[#f4f2eb]">{user.followers}</dd>
                </div>
                <div className="flex items-baseline justify-between border-b border-[#f4f2eb]/10 py-3 font-mono-tech text-xs">
                  <dt className="uppercase tracking-[0.14em] text-[#66635b]">Joined</dt>
                  <dd className="text-[#f4f2eb]">{formatMonthYear(user.created_at)}</dd>
                </div>
              </dl>

              <div className="mt-7">
                <MagneticButton strength={0.26}>
                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="external"
                    className="group inline-flex items-center gap-2.5 border border-[#f4f2eb]/22 px-5 py-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#f4f2eb] transition-colors hover:border-[#d4ff32] hover:bg-[#d4ff32] hover:text-[#0c0c0b]"
                  >
                    <FaGithub className="h-4 w-4" />
                    <span>Visit GitHub Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </MagneticButton>
              </div>
            </div>

            {/* Repositories + Recent Events Ledger */}
            <div className="space-y-12 lg:col-span-8">
              <div>
                <div className="mb-4 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#66635b]">
                  <span>Public Repositories</span>
                  <span className="text-[#d4ff32]">Live API</span>
                </div>

                {repos.length === 0 ? (
                  <p className="border-t border-[#f4f2eb]/12 py-8 text-sm text-[#98958b]">
                    No repositories to display yet.
                  </p>
                ) : (
                  <div className="border-t border-[#f4f2eb]/14">
                    {repos.map((repo) => (
                      <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="external"
                        className="group block border-b border-[#f4f2eb]/12 py-6 transition-colors hover:border-[#d4ff32]/60"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h4 className="font-display text-xl font-medium text-[#f4f2eb] transition-colors group-hover:text-[#d4ff32]">
                              {repo.name}
                            </h4>
                            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#98958b]">
                              {repo.description || 'No description added on GitHub yet.'}
                            </p>
                          </div>
                          <ArrowUpRight className="h-5 w-5 shrink-0 text-[#66635b] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d4ff32]" />
                        </div>

                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#66635b]">
                          <span>{repo.language || 'README / Setup'}</span>
                          <span>Stars: {repo.stargazers_count}</span>
                          <span>Forks: {repo.forks_count}</span>
                          <span>Updated {formatDate(repo.updated_at)}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Recent Public Activity */}
              <div>
                <p className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#66635b]">
                  Recent Public Activity
                </p>
                {events.length === 0 ? (
                  <p className="border-t border-[#f4f2eb]/12 py-5 text-sm text-[#98958b]">
                    No recent public activity events returned by GitHub.
                  </p>
                ) : (
                  <ul className="border-t border-[#f4f2eb]/12">
                    {events.map((ev) => (
                      <li
                        key={ev.id}
                        className="flex flex-col justify-between gap-1 border-b border-[#f4f2eb]/10 py-3.5 text-sm sm:flex-row sm:items-center"
                      >
                        <div className="flex items-center gap-3">
                          <span className="border border-[#f4f2eb]/16 px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#d4ff32]">
                            {eventLabel(ev.type)}
                          </span>
                          <span className="font-mono-tech text-xs text-[#f4f2eb]">
                            {ev.repo.name}
                          </span>
                        </div>
                        <span className="font-mono-tech text-[11px] text-[#66635b]">
                          {formatDate(ev.created_at)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
