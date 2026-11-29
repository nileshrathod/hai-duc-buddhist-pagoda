import {useEffect, useRef, useState} from 'react';
import {Check, Monitor, Moon, Sun} from 'lucide-react';
import {useTheme} from '../context/ThemeContext';
import type {ThemePreference} from '../types/cms';

interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

const OPTIONS: {value: ThemePreference; label: string; icon: typeof Sun}[] = [
  {value: 'light', label: 'Light', icon: Sun},
  {value: 'dark', label: 'Dark', icon: Moon},
  {value: 'system', label: 'System', icon: Monitor},
];

export function ThemeToggle({showLabel = false, className = ''}: ThemeToggleProps) {
  const {theme, preference, setPreference} = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  if (showLabel) {
    return (
      <div
        role="group"
        aria-label="Theme preference"
        className={`inline-flex items-center p-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] ${className}`}
      >
        {OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const active = preference === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setPreference(opt.value)}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--accent-gold)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const ActiveIcon = preference === 'system' ? Monitor : theme === 'dark' ? Moon : Sun;
  const activeLabel =
    preference === 'system'
      ? `System (${theme === 'dark' ? 'Dark' : 'Light'})`
      : theme === 'dark'
        ? 'Dark'
        : 'Light';

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Appearance theme: ${activeLabel}. Change theme`}
        title={`Theme: ${activeLabel}`}
        className="inline-flex items-center justify-center gap-1.5 min-h-[36px] min-w-[36px] sm:min-h-[40px] sm:min-w-[40px] px-2 sm:px-2.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors duration-200 cursor-pointer shrink-0"
      >
        <ActiveIcon className="w-[17px] h-[17px]" aria-hidden="true" />
        <span className="sr-only">Theme: {activeLabel}</span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Select appearance theme"
          className="absolute right-0 mt-2 w-44 max-w-[calc(100vw-1.5rem)] rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-xl py-1.5 z-50"
        >
          {OPTIONS.map((opt) => {
            const Icon = opt.icon;
            const active = preference === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setPreference(opt.value);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3.5 py-2 text-sm text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-medium'
                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{opt.label}</span>
                </span>
                {active && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
          <p className="px-3.5 pt-1.5 mt-1 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-tertiary)]">
            Active: {theme === 'dark' ? 'Dark' : 'Light'}
          </p>
        </div>
      )}
    </div>
  );
}
