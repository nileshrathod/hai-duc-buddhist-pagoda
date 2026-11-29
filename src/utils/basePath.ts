const GITHUB_PAGES_PROJECT_BASE = '/hai-duc-buddhist-pagoda';

/**
 * Resolves the application base path without a trailing slash ("" for domain root).
 * Uses Vite's build-time BASE_URL when configured for a subpath, and gracefully detects
 * the GitHub Pages project URL at runtime when built for the custom domain root ("/").
 */
export function resolveAppBasePath(): string {
  const configuredBase = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  if (configuredBase) {
    return configuredBase;
  }

  if (typeof window !== 'undefined') {
    const {hostname, pathname} = window.location;
    if (
      hostname.endsWith('.github.io') &&
      (pathname === GITHUB_PAGES_PROJECT_BASE ||
        pathname.startsWith(`${GITHUB_PAGES_PROJECT_BASE}/`))
    ) {
      return GITHUB_PAGES_PROJECT_BASE;
    }
  }

  return '';
}
