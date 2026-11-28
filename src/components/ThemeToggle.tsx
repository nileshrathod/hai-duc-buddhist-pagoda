import {Moon, Sun} from 'lucide-react';
import {useTheme} from '../context/ThemeContext';

interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export function ThemeToggle({showLabel = false, className = ''}: ThemeToggleProps) {
  const {theme, toggleTheme} = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      title={isDark ? 'Dark mode active — switch to light mode' : 'Light mode active — switch to dark mode'}
      className={`inline-flex items-center justify-center gap-2 min-h-[40px] min-w-[40px] rounded-md border transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
        showLabel ? 'px-3.5 py-2 text-sm font-medium' : 'p-2'
      } border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] ${className}`}
    >
      {isDark ? (
        <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
      ) : (
        <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
      )}
      {showLabel && <span>{isDark ? 'Dark Theme' : 'Light Theme'}</span>}
    </button>
  );
}
