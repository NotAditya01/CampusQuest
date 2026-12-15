import { PLACE_CATEGORIES, type PlaceCategory } from '@campusquest/shared';
import { useRef, useState } from 'react';
import maggi from '../../../../../assets/sprites/maggi-bowl.png';
import CampusBanner from '../../components/CampusBanner';
import { mockPlaces, type Place } from '../../lib/mockPlaces';
import { CATEGORY_LABELS } from '../../lib/placeDetails';
import PlaceCard from './PlaceCard';
import PlaceDetailSheet from './PlaceDetailSheet';

export default function EatsPage() {
  const [category, setCategory] = useState<PlaceCategory | 'all'>('all');
  const [selected, setSelected] = useState<Place | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  // Open and closed badges share one snapshot of the clock.
  const [now] = useState(() => new Date());

  const visible =
    category === 'all' ? mockPlaces : mockPlaces.filter((place) => place.category === category);

  function openPlace(place: Place, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setSelected(place);
  }

  function closeSheet() {
    setSelected(null);
    // The browser hands focus back on the frame after the dialog closes.
    requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }

  return (
    <section>
      <CampusBanner icon={maggi} title="Campus & Jhalwa Eats">
        Grab a quick samosa between lectures or meet friends for chai after class.
      </CampusBanner>

      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div role="group" aria-label="Filter by category" className="category-filter">
          <button
            type="button"
            aria-pressed={category === 'all'}
            onClick={() => setCategory('all')}
          >
            All
          </button>
          {PLACE_CATEGORIES.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={category === option}
              onClick={() => setCategory(option)}
            >
              {CATEGORY_LABELS[option]}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'spot' : 'spots'}
        </p>
      </div>

      <ul aria-label="Places" className="grid gap-5 sm:grid-cols-2">
        {visible.map((place) => (
          <li key={place.slug} className="grid min-w-0">
            <PlaceCard place={place} now={now} onOpen={openPlace} />
          </li>
        ))}
      </ul>

      {selected && <PlaceDetailSheet place={selected} now={now} onClose={closeSheet} />}
    </section>
  );
}
