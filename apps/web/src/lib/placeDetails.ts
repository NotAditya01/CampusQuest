import type { Place, PlaceCategory, PlaceHour } from './mockPlaces';

const DAY_MINUTES = 24 * 60;
const WEEK_MINUTES = 7 * DAY_MINUTES;
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const WEEK_DAYS: readonly number[] = [1, 2, 3, 4, 5, 6, 0];

export const CATEGORY_LABELS: Record<PlaceCategory, string> = {
  food: 'Food',
  study: 'Study',
  essentials: 'Essentials',
  hangout: 'Hangout',
  campus: 'Campus',
};

export function dayName(day: number): string {
  return DAY_NAMES[day] ?? '';
}

function toMinutes(time: string): number {
  const [hour = 0, minute = 0] = time.split(':').map(Number);
  return hour * 60 + minute;
}

export function formatTime(time: string): string {
  const minutes = toMinutes(time);
  const hour = Math.floor(minutes / 60) % 12 || 12;
  const period = minutes < 12 * 60 ? 'AM' : 'PM';
  return `${hour}:${String(minutes % 60).padStart(2, '0')} ${period}`;
}

export function formatHourRange(hour: PlaceHour): string {
  return `${formatTime(hour.openTime)} – ${formatTime(hour.closeTime)}`;
}

export interface PlaceStatus {
  isOpen: boolean;
  /** What happens next: "Till 3:30 AM" while open, "Opens 6:00 PM" when shut. */
  detail: string;
}

interface Slot {
  hour: PlaceHour;
  start: number;
  end: number;
}

function slotsOf(place: Place): Slot[] {
  return place.hours.map((hour) => ({
    hour,
    start: hour.dayOfWeek * DAY_MINUTES + toMinutes(hour.openTime),
    end:
      hour.dayOfWeek * DAY_MINUTES +
      toMinutes(hour.closeTime) +
      (hour.crossesMidnight ? DAY_MINUTES : 0),
  }));
}

function covers(slot: Slot, minute: number): boolean {
  return slot.start <= minute && minute < slot.end;
}

export function getPlaceStatus(place: Place, now: Date): PlaceStatus {
  const slots = slotsOf(place);
  const minute = now.getDay() * DAY_MINUTES + now.getHours() * 60 + now.getMinutes();

  const active = slots.find((slot) => covers(slot, minute) || covers(slot, minute + WEEK_MINUTES));
  if (active) {
    return { isOpen: true, detail: `Till ${formatTime(active.hour.closeTime)}` };
  }

  let next: Slot | undefined;
  let nextMinute = Number.POSITIVE_INFINITY;
  for (const slot of slots) {
    const opensAt = slot.start >= minute ? slot.start : slot.start + WEEK_MINUTES;
    if (opensAt < nextMinute) {
      nextMinute = opensAt;
      next = slot;
    }
  }
  if (!next) {
    return { isOpen: false, detail: 'Hours not listed' };
  }

  const day = Math.floor(nextMinute / DAY_MINUTES) % 7;
  const when = day === now.getDay() ? '' : `${dayName(day)} `;
  return { isOpen: false, detail: `Opens ${when}${formatTime(next.hour.openTime)}` };
}

export interface DayGroup {
  label: string;
  days: number[];
  hour: PlaceHour | undefined;
}

function sameHours(a: PlaceHour | undefined, b: PlaceHour | undefined): boolean {
  if (!a || !b) return a === b;
  return (
    a.openTime === b.openTime &&
    a.closeTime === b.closeTime &&
    a.crossesMidnight === b.crossesMidnight
  );
}

export function groupWeekHours(place: Place): DayGroup[] {
  const groups: DayGroup[] = [];
  for (const day of WEEK_DAYS) {
    const hour = place.hours.find((entry) => entry.dayOfWeek === day);
    const last = groups.at(-1);
    if (last && sameHours(last.hour, hour)) {
      last.days.push(day);
      last.label = `${dayName(last.days[0] ?? day)} – ${dayName(day)}`;
      continue;
    }
    groups.push({ label: dayName(day), days: [day], hour });
  }
  return groups;
}

export function getPriceRange(
  place: Pick<Place, 'avgCostForTwo' | 'items'>,
): { min: number; max: number } | null {
  if (place.items.length > 0) {
    const prices = place.items.map((item) => item.priceInr);
    return { min: Math.min(...prices), max: Math.max(...prices) };
  }
  if (!place.avgCostForTwo) return null;
  const snap = (value: number) => Math.round(value / 10) * 10;
  return {
    min: Math.max(10, snap(place.avgCostForTwo * 0.4)),
    max: snap(place.avgCostForTwo * 1.5),
  };
}
