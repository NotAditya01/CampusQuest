import atmKiosk from '../../../../../assets/sprites/atm-kiosk.png';
import campusBench from '../../../../../assets/sprites/campus-bench.png';
import cc3Building from '../../../../../assets/sprites/cc3-building.png';
import examHallPass from '../../../../../assets/sprites/exam-hall-pass.png';
import kulhadChai from '../../../../../assets/sprites/kulhad-chai.png';
import libraryBook from '../../../../../assets/sprites/library-book.png';
import maggiBowl from '../../../../../assets/sprites/maggi-bowl.png';
import nightCanteen from '../../../../../assets/sprites/night-canteen.png';
import pavilion from '../../../../../assets/sprites/Pavillion_IIITA.png';
import type { PlaceCategory } from '../../lib/mockPlaces';

// Art is a UI concern, so it lives here instead of on the Place type that
// GET /api/places will fill in. Places without art of their own fall back
// to a sprite for their category.
const byCategory: Record<PlaceCategory, string> = {
  food: maggiBowl,
  study: libraryBook,
  essentials: atmKiosk,
  hangout: campusBench,
  campus: cc3Building,
};

const bySlug: Record<string, string> = {
  'bh1-nescafe-night-canteen': nightCanteen,
  'jhalwa-chauraha-chai-corner': kulhadChai,
  'saraswati-gate-medical-store': atmKiosk,
  'muktaangan-open-air-theatre': pavilion,
  'iiita-health-centre': examHallPass,
};

export function getPlaceSprite(place: { slug: string; category: PlaceCategory }): string {
  return bySlug[place.slug] ?? byCategory[place.category];
}
