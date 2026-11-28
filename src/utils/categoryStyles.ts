import type {CategoryColorKey, EventCategoryItem, ManagedTempleEvent} from '../types/cms';

export interface CategoryStyleSpec {
  key: CategoryColorKey;
  label: string;
  badgeClass: string;
  dotClass: string;
  calendarChipClass: string;
  swatchHex: string;
}

export const CATEGORY_STYLE_MAP: Record<CategoryColorKey, CategoryStyleSpec> = {
  gold: {
    key: 'gold',
    label: 'Temple Gold',
    badgeClass:
      'border-[#B58A35]/40 bg-[#B58A35]/12 text-[#7E5D1A] dark:border-[#D5B16A]/45 dark:bg-[#D5B16A]/15 dark:text-[#E8CC8E]',
    dotClass: 'bg-[#B58A35] dark:bg-[#D5B16A]',
    calendarChipClass:
      'border-l-2 border-[#B58A35] bg-[#B58A35]/12 text-[#5B420F] hover:bg-[#B58A35]/20 dark:border-[#D5B16A] dark:bg-[#D5B16A]/15 dark:text-[#F2DEC0] dark:hover:bg-[#D5B16A]/25',
    swatchHex: '#B58A35',
  },
  sage: {
    key: 'sage',
    label: 'Lotus Sage',
    badgeClass:
      'border-[#2F7D57]/35 bg-[#2F7D57]/12 text-[#1E5B3D] dark:border-[#6EC497]/40 dark:bg-[#6EC497]/15 dark:text-[#A3E4C2]',
    dotClass: 'bg-[#2F7D57] dark:bg-[#6EC497]',
    calendarChipClass:
      'border-l-2 border-[#2F7D57] bg-[#2F7D57]/12 text-[#1A4D34] hover:bg-[#2F7D57]/20 dark:border-[#6EC497] dark:bg-[#6EC497]/15 dark:text-[#C5F0D8] dark:hover:bg-[#6EC497]/25',
    swatchHex: '#2F7D57',
  },
  crimson: {
    key: 'crimson',
    label: 'Lantern Crimson',
    badgeClass:
      'border-[#A83A2F]/35 bg-[#A83A2F]/12 text-[#802820] dark:border-[#E5867C]/40 dark:bg-[#E5867C]/15 dark:text-[#F4B4AD]',
    dotClass: 'bg-[#A83A2F] dark:bg-[#E5867C]',
    calendarChipClass:
      'border-l-2 border-[#A83A2F] bg-[#A83A2F]/12 text-[#6F221A] hover:bg-[#A83A2F]/20 dark:border-[#E5867C] dark:bg-[#E5867C]/15 dark:text-[#F8CBC6] dark:hover:bg-[#E5867C]/25',
    swatchHex: '#A83A2F',
  },
  indigo: {
    key: 'indigo',
    label: 'Dharma Indigo',
    badgeClass:
      'border-[#3D5A80]/35 bg-[#3D5A80]/12 text-[#29405E] dark:border-[#8AB0DF]/40 dark:bg-[#8AB0DF]/15 dark:text-[#BDD6F5]',
    dotClass: 'bg-[#3D5A80] dark:bg-[#8AB0DF]',
    calendarChipClass:
      'border-l-2 border-[#3D5A80] bg-[#3D5A80]/12 text-[#21354F] hover:bg-[#3D5A80]/20 dark:border-[#8AB0DF] dark:bg-[#8AB0DF]/15 dark:text-[#D1E3FA] dark:hover:bg-[#8AB0DF]/25',
    swatchHex: '#3D5A80',
  },
  teal: {
    key: 'teal',
    label: 'Pond Teal',
    badgeClass:
      'border-[#22747A]/35 bg-[#22747A]/12 text-[#165358] dark:border-[#6AC4CB]/40 dark:bg-[#6AC4CB]/15 dark:text-[#A8E5EA]',
    dotClass: 'bg-[#22747A] dark:bg-[#6AC4CB]',
    calendarChipClass:
      'border-l-2 border-[#22747A] bg-[#22747A]/12 text-[#13474B] hover:bg-[#22747A]/20 dark:border-[#6AC4CB] dark:bg-[#6AC4CB]/15 dark:text-[#C4F0F4] dark:hover:bg-[#6AC4CB]/25',
    swatchHex: '#22747A',
  },
  bronze: {
    key: 'bronze',
    label: 'Incense Bronze',
    badgeClass:
      'border-[#9C5C2E]/35 bg-[#9C5C2E]/12 text-[#73411E] dark:border-[#DFA272]/40 dark:bg-[#DFA272]/15 dark:text-[#F1C5A3]',
    dotClass: 'bg-[#9C5C2E] dark:bg-[#DFA272]',
    calendarChipClass:
      'border-l-2 border-[#9C5C2E] bg-[#9C5C2E]/12 text-[#623618] hover:bg-[#9C5C2E]/20 dark:border-[#DFA272] dark:bg-[#DFA272]/15 dark:text-[#F5D4BA] dark:hover:bg-[#DFA272]/25',
    swatchHex: '#9C5C2E',
  },
  stone: {
    key: 'stone',
    label: 'Courtyard Stone',
    badgeClass:
      'border-[#6E675C]/35 bg-[#6E675C]/12 text-[#4E4940] dark:border-[#B5ADA0]/40 dark:bg-[#B5ADA0]/15 dark:text-[#DDD7CD]',
    dotClass: 'bg-[#6E675C] dark:bg-[#B5ADA0]',
    calendarChipClass:
      'border-l-2 border-[#6E675C] bg-[#6E675C]/12 text-[#3F3B34] hover:bg-[#6E675C]/20 dark:border-[#B5ADA0] dark:bg-[#B5ADA0]/15 dark:text-[#E5E0D8] dark:hover:bg-[#B5ADA0]/25',
    swatchHex: '#6E675C',
  },
};

export const CATEGORY_COLOR_OPTIONS: CategoryStyleSpec[] = Object.values(CATEGORY_STYLE_MAP);

export function getCategoryStyle(
  categories: EventCategoryItem[],
  categoryId?: string,
  categoryName?: string
): CategoryStyleSpec {
  const found =
    categories.find((c) => c.id === categoryId) ??
    categories.find((c) => categoryName && c.name.toLowerCase() === categoryName.toLowerCase());
  return CATEGORY_STYLE_MAP[found?.colorKey ?? 'gold'] ?? CATEGORY_STYLE_MAP.gold;
}

/**
 * Formats a YYYY-MM-DD local date string into a readable Regina date label.
 */
export function formatReginaDateLabel(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return isoDate;
  }
  const [y, m, d] = parts;
  const date = new Date(Date.UTC(y, m - 1, d, 18, 0, 0)); // noon CST
  return new Intl.DateTimeFormat('en-CA', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'America/Regina',
  }).format(date);
}

/**
 * Formats HH:mm (24h) into 12-hour display (e.g. "2:00 PM").
 */
export function formatTime24To12(time24: string): string {
  const [hStr, mStr] = time24.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return time24;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${suffix}`;
}

/**
 * Extracts YYYY-MM-DD and HH:mm from a local ISO string (YYYY-MM-DDTHH:mm:ss).
 */
export function splitLocalIso(isoLocal: string): {date: string; time: string} {
  const [datePart, timePart = '10:00:00'] = isoLocal.split('T');
  return {
    date: datePart || '2027-05-16',
    time: timePart.slice(0, 5) || '10:00',
  };
}

export interface CalendarOccurrence {
  dateKey: string; // YYYY-MM-DD
  event: ManagedTempleEvent;
  isRecurrenceInstance: boolean;
}

/**
 * Expands events (including optional weekly, monthly, or annual recurrence)
 * for a visible calendar month (year, monthIndex 0..11).
 */
export function getOccurrencesForMonth(
  events: ManagedTempleEvent[],
  year: number,
  monthIndex: number
): CalendarOccurrence[] {
  const results: CalendarOccurrence[] = [];
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  for (const event of events) {
    const {date} = splitLocalIso(event.calendarSchedule.startIsoLocal);
    const [evYear, evMonth, evDay] = date.split('-').map(Number);
    if (!evYear || !evMonth || !evDay) continue;

    const baseDate = new Date(evYear, evMonth - 1, evDay);
    const monthEnd = new Date(year, monthIndex, daysInMonth);

    // Do not show recurring instances before the event's base start date
    if (event.recurrence === 'none') {
      if (evYear === year && evMonth - 1 === monthIndex) {
        results.push({
          dateKey: `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(evDay).padStart(2, '0')}`,
          event,
          isRecurrenceInstance: false,
        });
      }
      continue;
    }

    if (baseDate > monthEnd) continue;

    if (event.recurrence === 'annual') {
      if (evMonth - 1 === monthIndex && evYear <= year) {
        const clampedDay = Math.min(evDay, daysInMonth);
        results.push({
          dateKey: `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(clampedDay).padStart(2, '0')}`,
          event,
          isRecurrenceInstance: evYear !== year,
        });
      }
    } else if (event.recurrence === 'monthly') {
      const clampedDay = Math.min(evDay, daysInMonth);
      const candidate = new Date(year, monthIndex, clampedDay);
      if (candidate >= baseDate) {
        results.push({
          dateKey: `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(clampedDay).padStart(2, '0')}`,
          event,
          isRecurrenceInstance: !(evYear === year && evMonth - 1 === monthIndex),
        });
      }
    } else if (event.recurrence === 'weekly') {
      const targetDow = baseDate.getDay();
      for (let d = 1; d <= daysInMonth; d++) {
        const candidate = new Date(year, monthIndex, d);
        if (candidate >= baseDate && candidate.getDay() === targetDow) {
          results.push({
            dateKey: `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
            event,
            isRecurrenceInstance:
              !(evYear === year && evMonth - 1 === monthIndex && evDay === d),
          });
        }
      }
    }
  }

  return results;
}
