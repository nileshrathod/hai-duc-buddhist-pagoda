import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {ResolvedTheme, ThemePreference} from '../types/cms';
import {ADMIN_DEFAULT_THEME_KEY} from '../storage/siteStore';

export type ThemeMode = ResolvedTheme;

interface ThemeContextValue {
  /** Effective resolved visual theme ('light' | 'dark') */
  theme: ResolvedTheme;
  /** Active preference ('system' | 'light' | 'dark') */
  preference: ThemePreference;
  /** True when the visitor explicitly chose a preference overriding the site default */
  hasVisitorOverride: boolean;
  /** Set visitor preference ('system' | 'light' | 'dark') */
  setPreference: (pref: ThemePreference) => void;
  /** Clear manual visitor override so the browser follows the site default theme */
  clearVisitorOverride: () => void;
  /** Convenience cycle / toggle */
  toggleTheme: () => void;
  setTheme: (mode: ResolvedTheme) => void;
}

const VISITOR_STORAGE_KEY = 'hai-duc-visitor-theme';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function isThemePreference(val: string | null): val is ThemePreference {
  return val === 'system' || val === 'light' || val === 'dark';
}

function getSystemResolvedTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readVisitorPreference(): ThemePreference | null {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(VISITOR_STORAGE_KEY);
    return isThemePreference(val) ? val : null;
  } catch {
    return null;
  }
}

function readAdminDefaultPreference(): ThemePreference {
  if (typeof window === 'undefined') return 'system';
  try {
    const val = window.localStorage.getItem(ADMIN_DEFAULT_THEME_KEY);
    return isThemePreference(val) ? val : 'system';
  } catch {
    return 'system';
  }
}

export function ThemeProvider({
  children,
  adminDefaultTheme,
}: {
  children: React.ReactNode;
  adminDefaultTheme?: ThemePreference;
}) {
  const [visitorPref, setVisitorPref] = useState<ThemePreference | null>(readVisitorPreference);
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(getSystemResolvedTheme);

  const effectivePreference: ThemePreference =
    visitorPref ?? adminDefaultTheme ?? readAdminDefaultPreference();

  const resolvedTheme: ResolvedTheme =
    effectivePreference === 'system' ? systemTheme : effectivePreference;

  // Listen live for OS/browser prefers-color-scheme changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };

    setSystemTheme(media.matches ? 'dark' : 'light');

    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', handleChange);
      return () => media.removeEventListener('change', handleChange);
    }
    media.addListener(handleChange);
    return () => media.removeListener(handleChange);
  }, []);

  // Apply resolved theme cleanly to documentElement & meta theme-color
  useEffect(() => {
    const root = document.documentElement;
    if (resolvedTheme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', resolvedTheme === 'dark' ? '#141414' : '#FAF8F2');
    }
  }, [resolvedTheme]);

  const setPreference = useCallback((pref: ThemePreference) => {
    setVisitorPref(pref);
    try {
      window.localStorage.setItem(VISITOR_STORAGE_KEY, pref);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const clearVisitorOverride = useCallback(() => {
    setVisitorPref(null);
    try {
      window.localStorage.removeItem(VISITOR_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setTheme = useCallback(
    (mode: ResolvedTheme) => {
      setPreference(mode);
    },
    [setPreference]
  );

  const toggleTheme = useCallback(() => {
    setPreference(resolvedTheme === 'light' ? 'dark' : 'light');
  }, [resolvedTheme, setPreference]);

  return (
    <ThemeContext.Provider
      value={{
        theme: resolvedTheme,
        preference: effectivePreference,
        hasVisitorOverride: visitorPref !== null,
        setPreference,
        clearVisitorOverride,
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
