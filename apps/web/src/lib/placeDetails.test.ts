import { createPlaceSchema } from '@campusquest/shared';
import { describe, expect, it } from 'vitest';
import { mockPlaces } from './mockPlaces';
import { formatTime, getPlaceStatus, getPriceRange, groupWeekHours } from './placeDetails';

// 4 January 2026 is a Sunday, so dayOfWeek lines up with the mock hours.
function at(dayOfWeek: number, time: string): Date {
  const [hour = 0, minute = 0] = time.split(':').map(Number);
  return new Date(2026, 0, 4 + dayOfWeek, hour, minute);
}

const place = (slug: string) => {
  const found = mockPlaces.find((entry) => entry.slug === slug);
  if (!found) throw new Error(`No mock place named ${slug}`);
  return found;
};

describe('mockPlaces', () => {
  it('only contains places that the seed file knows about', () => {
    expect(mockPlaces.map((entry) => entry.slug)).toEqual([
      'iiita-central-library-night-room',
      'bh1-nescafe-night-canteen',
      'jhalwa-chauraha-chai-corner',
      'saraswati-gate-medical-store',
      'muktaangan-open-air-theatre',
      'admin-lecture-hall-complex',
      'iiita-health-centre',
    ]);
  });

  it('passes every place through the shared schema the API will validate with', () => {
    for (const entry of mockPlaces) {
      const result = createPlaceSchema.safeParse(entry);
      expect(result.success, entry.slug).toBe(true);
    }
  });
});

describe('formatTime', () => {
  it('reads a 24-hour clock as a 12-hour one', () => {
    expect(formatTime('18:00')).toBe('6:00 PM');
    expect(formatTime('03:30')).toBe('3:30 AM');
    expect(formatTime('00:00')).toBe('12:00 AM');
    expect(formatTime('12:30')).toBe('12:30 PM');
  });
});

describe('getPlaceStatus', () => {
  it("is open inside the day's slot and reports when it closes", () => {
    expect(getPlaceStatus(place('bh1-nescafe-night-canteen'), at(2, '19:00'))).toEqual({
      isOpen: true,
      detail: 'Till 3:30 AM',
    });
  });

  it("stays open after midnight under the previous day's slot", () => {
    expect(getPlaceStatus(place('bh1-nescafe-night-canteen'), at(2, '02:00')).isOpen).toBe(true);
    expect(getPlaceStatus(place('bh1-nescafe-night-canteen'), at(2, '04:00'))).toEqual({
      isOpen: false,
      detail: 'Opens 6:00 PM',
    });
  });

  it('jumps to the next listed day when today has none', () => {
    // The chai corner only lists Monday and Saturday.
    expect(getPlaceStatus(place('jhalwa-chauraha-chai-corner'), at(2, '10:00'))).toEqual({
      isOpen: false,
      detail: 'Opens Sat 6:30 AM',
    });
  });

  it('wraps from Saturday night into Sunday morning', () => {
    const saturdayNight = new Date(2026, 0, 10, 23, 0);
    expect(getPlaceStatus(place('bh1-nescafe-night-canteen'), saturdayNight).isOpen).toBe(true);
    expect(
      getPlaceStatus(place('bh1-nescafe-night-canteen'), new Date(2026, 0, 11, 1, 30)).isOpen,
    ).toBe(true);
  });
});

describe('getPriceRange', () => {
  it('uses actual menu min and max when a place has items', () => {
    expect(getPriceRange(place('bh1-nescafe-night-canteen'))).toEqual({ min: 30, max: 50 });
  });

  it('falls back to the average for two when no items are listed', () => {
    expect(getPriceRange({ avgCostForTwo: 100, items: [] })).toEqual({ min: 40, max: 150 });
    expect(getPriceRange({ avgCostForTwo: 60, items: [] })).toEqual({ min: 20, max: 90 });
  });

  it('has no range for free or unpriced places', () => {
    expect(getPriceRange({ avgCostForTwo: 0, items: [] })).toBeNull();
    expect(getPriceRange({ avgCostForTwo: null, items: [] })).toBeNull();
  });
});

describe('groupWeekHours', () => {
  it('collapses days that share hours and keeps closed days apart', () => {
    expect(
      groupWeekHours(place('jhalwa-chauraha-chai-corner')).map((group) => [
        group.label,
        group.days,
      ]),
    ).toEqual([
      ['Mon', [1]],
      ['Tue – Fri', [2, 3, 4, 5]],
      ['Sat', [6]],
      ['Sun', [0]],
    ]);
  });

  it('shows a place open all week as a single row', () => {
    expect(groupWeekHours(place('bh1-nescafe-night-canteen'))).toHaveLength(1);
  });
});
