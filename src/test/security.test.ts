import { describe, expect, it, vi, beforeEach } from 'vitest';
import { safeText, sanitizeContactHref, sanitizeExternalUrl } from '../utils/security';
import { FALLBACK_GITHUB_SNAPSHOT, fetchGitHubSnapshot } from '../services/github';

describe('security utilities', () => {
  it('blocks dangerous protocols and keeps safe https links', () => {
    expect(sanitizeExternalUrl('javascript:alert(1)')).toBeNull();
    expect(sanitizeExternalUrl('data:text/html,<script>alert(1)</script>')).toBeNull();
    expect(sanitizeExternalUrl('vbscript:msgbox(1)')).toBeNull();
    expect(sanitizeExternalUrl('https://github.com/shubhamraghawant')).toBe(
      'https://github.com/shubhamraghawant',
    );
  });

  it('allows mailto and tel contact URIs while blocking scripts', () => {
    expect(sanitizeContactHref('mailto:shubhamraghawant@gmail.com')).toBe(
      'mailto:shubhamraghawant@gmail.com',
    );
    expect(sanitizeContactHref('tel:+919146390766')).toBe('tel:+919146390766');
    expect(sanitizeContactHref('javascript:evil()')).toBe('#');
  });

  it('strips ASCII control chars cleanly', () => {
    expect(safeText('Hello\u0000\u0007 World', 50)).toBe('Hello World');
  });
});

describe('fetchGitHubSnapshot', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it('sanitizes malicious URLs returned by external API payloads', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          login: 'shubhamraghawant',
          avatar_url: 'javascript:alert(1)',
          html_url: 'https://github.com/shubhamraghawant',
          public_repos: 10,
          followers: 5,
          following: 2,
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [
          {
            name: 'payflow',
            description: 'Payment microservices',
            language: 'Java',
            stargazers_count: 3,
            forks_count: 1,
            html_url: 'https://github.com/shubhamraghawant/payflow',
            homepage: 'javascript:evil()',
            updated_at: '2026-11-26T00:00:00Z',
            fork: false,
          },
        ],
      });

    vi.stubGlobal('fetch', fetchMock);
    const snapshot = await fetchGitHubSnapshot();

    expect(snapshot.source).toBe('live');
    expect(snapshot.avatarUrl).toBe(FALLBACK_GITHUB_SNAPSHOT.avatarUrl);
    expect(snapshot.repos[0]?.homepage).toBeNull();
    expect(snapshot.repos[0]?.stars).toBe(3);
  });

  it('falls back safely on network failure', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    const snapshot = await fetchGitHubSnapshot();
    expect(snapshot.source).toBe('fallback');
    expect(snapshot.repos.length).toBeGreaterThan(0);
  });
});
