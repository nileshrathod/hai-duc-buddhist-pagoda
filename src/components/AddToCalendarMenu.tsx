import {useEffect, useRef, useState} from 'react';
import {CalendarPlus, ChevronDown, Download, ExternalLink} from 'lucide-react';
import {
  buildGoogleCalendarUrl,
  buildOutlookCalendarUrl,
  CalendarExportableEvent,
  downloadEventIcs,
} from '../utils/calendarExport';
import {resolveAppBasePath} from '../utils/basePath';

interface AddToCalendarMenuProps {
  event: CalendarExportableEvent;
  align?: 'left' | 'right';
}

export function AddToCalendarMenu({event, align = 'left'}: AddToCalendarMenuProps) {
  const [open, setOpen] = useState(false);
  const [downloadedNotice, setDownloadedNotice] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const basePath = resolveAppBasePath();
  const eventUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${basePath}/events/${event.slug}` : '';

  let googleUrl = '#';
  let outlookUrl = '#';
  try {
    googleUrl = buildGoogleCalendarUrl(event, eventUrl);
    outlookUrl = buildOutlookCalendarUrl(event, eventUrl);
  } catch {
    // Fallback gracefully if an admin enters an unusual time span
  }

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleDownloadIcs = () => {
    downloadEventIcs(event, eventUrl);
    setDownloadedNotice(true);
    setOpen(false);
    window.setTimeout(() => setDownloadedNotice(false), 4500);
  };

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors cursor-pointer whitespace-nowrap"
      >
        <CalendarPlus className="w-4 h-4 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
        <span>Add to Calendar</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Choose a calendar option"
          className={`absolute z-30 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-soft)] py-2 ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          <a
            role="menuitem"
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--accent-gold)] transition-colors"
          >
            <span>Google Calendar</span>
            <ExternalLink className="w-3.5 h-3.5 text-[var(--text-tertiary)] shrink-0" aria-hidden="true" />
          </a>

          <a
            role="menuitem"
            href={outlookUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--accent-gold)] transition-colors"
          >
            <span>Outlook Calendar</span>
            <ExternalLink className="w-3.5 h-3.5 text-[var(--text-tertiary)] shrink-0" aria-hidden="true" />
          </a>

          <button
            role="menuitem"
            type="button"
            onClick={handleDownloadIcs}
            className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left text-sm text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
          >
            <span>Download Calendar File (.ics)</span>
            <Download className="w-3.5 h-3.5 text-[var(--text-tertiary)] shrink-0" aria-hidden="true" />
          </button>

          <div className="mt-1.5 pt-2 px-4 border-t border-[var(--border-subtle)] text-[11px] leading-relaxed text-[var(--text-tertiary)]">
            Opens in your chosen calendar app or downloads an .ics file for Apple Calendar, Outlook,
            and Google import (America/Regina CST).
            {event.calendarSchedule.isDemoSchedule && (
              <span className="block mt-1 text-[var(--text-secondary)]">
                Labeled as a sample demonstration date until confirmed by the temple.
              </span>
            )}
          </div>
        </div>
      )}

      {downloadedNotice && (
        <p
          role="status"
          className="mt-2 text-xs text-[var(--accent-gold)]"
        >
          Calendar file downloaded (.ics). Open it in Apple Calendar, Outlook, or Google Calendar to
          save.
        </p>
      )}
    </div>
  );
}
