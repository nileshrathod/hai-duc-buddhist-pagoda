import type {EventCalendarSchedule} from '../data/eventsData';

export interface CalendarExportableEvent {
  id: string;
  slug: string;
  title: string;
  summary: string;
  venue: string;
  address: string;
  calendarSchedule: EventCalendarSchedule;
}

/**
 * Regina, Saskatchewan observes Central Standard Time (UTC-06:00) year-round
 * with no Daylight Saving Time transitions.
 */
const REGINA_TIMEZONE = 'America/Regina';
const REGINA_UTC_OFFSET = '-06:00';

function parseLocalIso(isoLocal: string): {
  year: string;
  month: string;
  day: string;
  hour: string;
  minute: string;
  second: string;
} {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(isoLocal.trim());
  if (!match) {
    throw new Error(`Invalid local ISO timestamp: ${isoLocal}`);
  }
  return {
    year: match[1],
    month: match[2],
    day: match[3],
    hour: match[4],
    minute: match[5],
    second: match[6] ?? '00',
  };
}

function toCompactLocalTimestamp(isoLocal: string): string {
  const p = parseLocalIso(isoLocal);
  return `${p.year}${p.month}${p.day}T${p.hour}${p.minute}${p.second}`;
}

function toUtcCompactTimestamp(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getUTCFullYear()}` +
    `${pad(date.getUTCMonth() + 1)}` +
    `${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}` +
    `${pad(date.getUTCMinutes())}` +
    `${pad(date.getUTCSeconds())}Z`
  );
}

function escapeIcsText(input: string): string {
  return input
    .replace(/\\/g, '\\\\')
    .replace(/\r\n/g, '\\n')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function buildCalendarTitle(event: CalendarExportableEvent): string {
  return event.calendarSchedule.isDemoSchedule
    ? `${event.title} (Sample — Confirm with Temple)`
    : event.title;
}

function buildCalendarDescription(event: CalendarExportableEvent, eventUrl: string): string {
  const lines: string[] = [];
  if (event.calendarSchedule.isDemoSchedule) {
    lines.push(
      '[DEMONSTRATION SAMPLE EVENT — Please confirm actual dates and times with Hai Duc Buddhist Pagoda at 306-565-0539 before attending.]'
    );
    lines.push('');
  }
  lines.push(event.summary);
  lines.push('');
  lines.push(`Venue: ${event.venue}`);
  lines.push(`Address: ${event.address}`);
  lines.push(`Telephone: 306-565-0539`);
  if (eventUrl) {
    lines.push(`Event Details: ${eventUrl}`);
  }
  return lines.join('\n');
}

function assertValidRange(event: CalendarExportableEvent): void {
  const startMs = Date.parse(`${event.calendarSchedule.startIsoLocal}${REGINA_UTC_OFFSET}`);
  const endMs = Date.parse(`${event.calendarSchedule.endIsoLocal}${REGINA_UTC_OFFSET}`);
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) {
    throw new Error(`Invalid calendar schedule range for event ${event.id}`);
  }
}

export function buildGoogleCalendarUrl(event: CalendarExportableEvent, eventUrl: string): string {
  assertValidRange(event);
  const startCompact = toCompactLocalTimestamp(event.calendarSchedule.startIsoLocal);
  const endCompact = toCompactLocalTimestamp(event.calendarSchedule.endIsoLocal);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: buildCalendarTitle(event),
    dates: `${startCompact}/${endCompact}`,
    ctz: REGINA_TIMEZONE,
    location: `${event.venue}, ${event.address}`,
    details: buildCalendarDescription(event, eventUrl),
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildOutlookCalendarUrl(event: CalendarExportableEvent, eventUrl: string): string {
  assertValidRange(event);
  const startWithOffset = `${event.calendarSchedule.startIsoLocal}${REGINA_UTC_OFFSET}`;
  const endWithOffset = `${event.calendarSchedule.endIsoLocal}${REGINA_UTC_OFFSET}`;

  const params = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: buildCalendarTitle(event),
    startdt: startWithOffset,
    enddt: endWithOffset,
    location: `${event.venue}, ${event.address}`,
    body: buildCalendarDescription(event, eventUrl),
  });

  return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
}

export function buildIcsContent(event: CalendarExportableEvent, eventUrl: string): string {
  assertValidRange(event);
  const dtStamp = toUtcCompactTimestamp(new Date());
  const dtStart = toCompactLocalTimestamp(event.calendarSchedule.startIsoLocal);
  const dtEnd = toCompactLocalTimestamp(event.calendarSchedule.endIsoLocal);
  const uid = `${event.slug}@haiducpagoda-regina.local`;
  const summary = escapeIcsText(buildCalendarTitle(event));
  const description = escapeIcsText(buildCalendarDescription(event, eventUrl));
  const location = escapeIcsText(`${event.venue}, ${event.address}`);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Hai Duc Buddhist Pagoda//Regina Website//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    `TZID:${REGINA_TIMEZONE}`,
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:-0600',
    'TZOFFSETTO:-0600',
    'TZNAME:CST',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART;TZID=${REGINA_TIMEZONE}:${dtStart}`,
    `DTEND;TZID=${REGINA_TIMEZONE}:${dtEnd}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    ...(eventUrl ? [`URL:${eventUrl}`] : []),
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

export function downloadEventIcs(event: CalendarExportableEvent, eventUrl: string): void {
  const icsContent = buildIcsContent(event, eventUrl);
  const blob = new Blob([icsContent], {type: 'text/calendar;charset=utf-8'});
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = `hai-duc-pagoda-${event.slug}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}
