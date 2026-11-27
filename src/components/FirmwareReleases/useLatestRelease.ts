import {useEffect, useState} from 'react';

export interface GitHubRelease {
  tagName: string;
  name: string;
  publishedAt: string | null;
  htmlUrl: string;
  body: string;
}

interface CacheEntry {
  timestamp: number;
  data: GitHubRelease;
}

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutos
const memoryCache = new Map<string, CacheEntry>();
const inflightRequests = new Map<string, Promise<GitHubRelease | null>>();

function getStorageKey(repo: string): string {
  return `tergo_gh_release_${repo}`;
}

function readCachedRelease(repo: string): GitHubRelease | null {
  const now = Date.now();
  const inMem = memoryCache.get(repo);
  if (inMem && now - inMem.timestamp < CACHE_TTL_MS) {
    return inMem.data;
  }

  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const raw = window.sessionStorage.getItem(getStorageKey(repo));
      if (raw) {
        const parsed = JSON.parse(raw) as CacheEntry;
        if (parsed && parsed.data && now - parsed.timestamp < CACHE_TTL_MS) {
          memoryCache.set(repo, parsed);
          return parsed.data;
        }
      }
    }
  } catch {
    // Ignora falhas de acesso ao sessionStorage
  }

  return null;
}

function writeCachedRelease(repo: string, data: GitHubRelease): void {
  const entry: CacheEntry = {timestamp: Date.now(), data};
  memoryCache.set(repo, entry);
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(getStorageKey(repo), JSON.stringify(entry));
    }
  } catch {
    // Ignora erro de quota ou storage bloqueado
  }
}

async function fetchLatestRelease(repo: string): Promise<GitHubRelease | null> {
  const existing = inflightRequests.get(repo);
  if (existing) {
    return existing;
  }

  const request = (async () => {
    try {
      const response = await fetch(
        `https://api.github.com/repos/${repo}/releases/latest`,
        {
          headers: {
            Accept: 'application/vnd.github+json',
          },
        },
      );

      if (!response.ok) {
        return null;
      }

      const json = (await response.json()) as {
        tag_name?: string;
        name?: string;
        published_at?: string;
        html_url?: string;
        body?: string;
      };

      if (!json.tag_name) {
        return null;
      }

      const data: GitHubRelease = {
        tagName: json.tag_name,
        name: json.name?.trim() || json.tag_name,
        publishedAt: json.published_at ?? null,
        htmlUrl:
          json.html_url || `https://github.com/${repo}/releases/latest`,
        body: json.body?.trim() || '',
      };

      writeCachedRelease(repo, data);
      return data;
    } catch {
      return null;
    } finally {
      inflightRequests.delete(repo);
    }
  })();

  inflightRequests.set(repo, request);
  return request;
}

export function formatReleaseDate(isoDate: string | null): string | null {
  if (!isoDate) {
    return null;
  }
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatShortTag(tagName: string): string {
  const match = tagName.match(/v\d+(?:\.\d+)*/i);
  return match ? match[0] : tagName;
}

export function useLatestRelease(repo: string): {
  release: GitHubRelease | null;
  loading: boolean;
} {
  const [release, setRelease] = useState<GitHubRelease | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;

    const cached = readCachedRelease(repo);
    if (cached) {
      setRelease(cached);
      setLoading(false);
      return () => {
        active = false;
      };
    }

    setLoading(true);
    fetchLatestRelease(repo).then((data) => {
      if (!active) {
        return;
      }
      setRelease(data);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [repo]);

  return {release, loading};
}
