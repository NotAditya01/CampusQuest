import type { PlaceCategory } from '@campusquest/shared';

export type { PlaceCategory };

// Local stand-in for GET /api/places. Every place, hour and item below is copied
// from apps/api/prisma/seed.ts, so swapping in the API response is a data change only.
// dayOfWeek follows Date.getDay(): 0 is Sunday and 6 is Saturday.

export interface PlaceHour {
  dayOfWeek: number;
  openTime: string;
  closeTime: string;
  crossesMidnight: boolean;
}

export interface PlaceItem {
  id: string;
  name: string;
  priceInr: number;
  category: string;
  isVeg: boolean;
  isPopular: boolean;
}

export interface Place {
  slug: string;
  name: string;
  description: string;
  category: PlaceCategory;
  zone: string;
  address: string;
  latitude: number;
  longitude: number;
  /** 0 marks a place where there is nothing to pay for. */
  avgCostForTwo: number | null;
  isLateNight: boolean;
  hours: PlaceHour[];
  items: PlaceItem[];
}

export const mockPlaces: Place[] = [
  {
    slug: 'iiita-central-library-night-room',
    name: 'IIITA Central Library (Night Reading Room)',
    description:
      'Quiet air-conditioned study hall with power outlets open past midnight during exams.',
    category: 'study',
    zone: 'IIITA Campus',
    address: 'Central Library Block, IIIT Allahabad, Devghat, Jhalwa',
    latitude: 25.4294,
    longitude: 81.7706,
    avgCostForTwo: 0,
    isLateNight: true,
    hours: [
      { dayOfWeek: 1, openTime: '08:00', closeTime: '02:00', crossesMidnight: true },
      { dayOfWeek: 2, openTime: '08:00', closeTime: '02:00', crossesMidnight: true },
      { dayOfWeek: 3, openTime: '08:00', closeTime: '02:00', crossesMidnight: true },
      { dayOfWeek: 4, openTime: '08:00', closeTime: '02:00', crossesMidnight: true },
      { dayOfWeek: 5, openTime: '08:00', closeTime: '02:00', crossesMidnight: true },
    ],
    items: [],
  },
  {
    slug: 'bh1-nescafe-night-canteen',
    name: 'BH-1 Nescafe & Night Canteen',
    description: 'Go-to late-night hostel canteen for hot Maggi, cold coffee, and post-lab snacks.',
    category: 'food',
    zone: 'Boys Hostel Zone',
    address: 'Near Boys Hostel 1, IIIT Allahabad',
    latitude: 25.4312,
    longitude: 81.7689,
    avgCostForTwo: 140,
    isLateNight: true,
    hours: [
      { dayOfWeek: 0, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 1, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 2, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 3, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 4, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 5, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
      { dayOfWeek: 6, openTime: '18:00', closeTime: '03:30', crossesMidnight: true },
    ],
    items: [
      {
        id: 'seed-item-bh1-maggi',
        name: 'Cheese Masala Maggi',
        priceInr: 45,
        category: 'snacks',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-bh1-coffee',
        name: 'Iced Cold Coffee',
        priceInr: 50,
        category: 'beverages',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-bh1-bunmaska',
        name: 'Toasted Bun Maska',
        priceInr: 30,
        category: 'snacks',
        isVeg: true,
        isPopular: false,
      },
    ],
  },
  {
    slug: 'jhalwa-chauraha-chai-corner',
    name: 'Jhalwa Chauraha Chai & Samosa Corner',
    description:
      'Classic roadside tea stall outside the main gate for evening chai and hot samosas.',
    category: 'food',
    zone: 'Jhalwa',
    address: 'Jhalwa Chauraha, Prayagraj',
    latitude: 25.4328,
    longitude: 81.7731,
    avgCostForTwo: 60,
    isLateNight: false,
    hours: [
      { dayOfWeek: 1, openTime: '06:30', closeTime: '22:00', crossesMidnight: false },
      { dayOfWeek: 6, openTime: '06:30', closeTime: '22:00', crossesMidnight: false },
    ],
    items: [
      {
        id: 'seed-item-jhalwa-chai',
        name: 'Adrak Cutting Chai',
        priceInr: 15,
        category: 'beverages',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-jhalwa-samosa',
        name: 'Aloo Samosa (2 pcs)',
        priceInr: 24,
        category: 'snacks',
        isVeg: true,
        isPopular: true,
      },
    ],
  },
  {
    slug: 'saraswati-gate-medical-store',
    name: 'Saraswati Gate Medical & Essentials',
    description: 'Late-evening pharmacy and daily essentials shop near the campus gate.',
    category: 'essentials',
    zone: 'Jhalwa',
    address: 'Saraswati Gate Road, Jhalwa',
    latitude: 25.4318,
    longitude: 81.7722,
    avgCostForTwo: 100,
    isLateNight: true,
    hours: [
      { dayOfWeek: 0, openTime: '08:00', closeTime: '01:00', crossesMidnight: true },
      { dayOfWeek: 1, openTime: '08:00', closeTime: '01:00', crossesMidnight: true },
      { dayOfWeek: 3, openTime: '08:00', closeTime: '01:00', crossesMidnight: true },
      { dayOfWeek: 5, openTime: '08:00', closeTime: '01:00', crossesMidnight: true },
    ],
    items: [
      {
        id: 'seed-item-med-ors',
        name: 'Electral ORS Pack',
        priceInr: 22,
        category: 'pharmacy',
        isVeg: true,
        isPopular: true,
      },
      {
        id: 'seed-item-med-aid',
        name: 'Bandage & Antiseptic Kit',
        priceInr: 65,
        category: 'pharmacy',
        isVeg: true,
        isPopular: false,
      },
    ],
  },
  {
    slug: 'muktaangan-open-air-theatre',
    name: 'Muktaangan Open Air Theatre',
    description:
      'Heart of IIITA cultural nights, Effervescence events, and late-evening jam sessions.',
    category: 'hangout',
    zone: 'IIITA Campus',
    address: 'Central Plaza, IIIT Allahabad',
    latitude: 25.4299,
    longitude: 81.7701,
    avgCostForTwo: 0,
    isLateNight: true,
    hours: [{ dayOfWeek: 6, openTime: '00:00', closeTime: '23:59', crossesMidnight: false }],
    items: [],
  },
  {
    slug: 'admin-lecture-hall-complex',
    name: 'Lecture Hall Complex (CC-1 / CC-2)',
    description: 'Main academic labs, coding contest venues, and daytime classrooms.',
    category: 'campus',
    zone: 'IIITA Campus',
    address: 'Academic Block, IIIT Allahabad',
    latitude: 25.4288,
    longitude: 81.7712,
    avgCostForTwo: 0,
    isLateNight: false,
    hours: [{ dayOfWeek: 1, openTime: '08:00', closeTime: '21:00', crossesMidnight: false }],
    items: [],
  },
  {
    slug: 'iiita-health-centre',
    name: 'IIITA Health Centre & Ambulance Bay',
    description: '24/7 campus medical clinic and emergency ambulance dispatch point.',
    category: 'essentials',
    zone: 'IIITA Campus',
    address: 'Health Centre Building, IIIT Allahabad',
    latitude: 25.4304,
    longitude: 81.7695,
    avgCostForTwo: 0,
    isLateNight: true,
    hours: [{ dayOfWeek: 0, openTime: '00:00', closeTime: '23:59', crossesMidnight: false }],
    items: [],
  },
];
