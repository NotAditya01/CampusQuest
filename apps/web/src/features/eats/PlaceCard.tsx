import RetroCard from '../../components/RetroCard';
import type { Place } from '../../lib/mockPlaces';
import { CATEGORY_LABELS, getPlaceStatus, getPriceRange } from '../../lib/placeDetails';
import { getPlaceSprite } from './placeSprites';

interface PlaceCardProps {
  place: Place;
  now: Date;
  onOpen: (place: Place, trigger: HTMLButtonElement) => void;
}

export default function PlaceCard({ place, now, onOpen }: PlaceCardProps) {
  const status = getPlaceStatus(place, now);
  const price = getPriceRange(place);

  return (
    <RetroCard as="article" className="place-card flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <img className="sprite w-14 shrink-0" src={getPlaceSprite(place)} alt="" />
        <div className="flex flex-wrap justify-end gap-2">
          {place.isLateNight && <span className="badge text-gold-xp">Late night</span>}
          <span className={`badge ${status.isOpen ? 'text-open-green' : 'text-closed-red'}`}>
            <span aria-hidden="true" className="mr-1 inline-block size-1.5 bg-current" />
            {status.isOpen ? 'Open' : 'Closed'}
          </span>
        </div>
      </div>

      <h3 className="mt-3">
        <button
          type="button"
          className="place-card-trigger"
          aria-haspopup="dialog"
          onClick={(event) => onOpen(place, event.currentTarget)}
        >
          {place.name}
        </button>
      </h3>

      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
        <span className="badge text-ink">{CATEGORY_LABELS[place.category]}</span>
        {place.zone}
      </p>

      <p className="mt-2 line-clamp-3 text-sm text-muted">{place.description}</p>

      <p className="mt-auto flex flex-wrap items-end justify-between gap-x-3 gap-y-1 border-t-2 border-dashed border-(--shadow) pt-3">
        <span className="font-pixel text-[10px] leading-relaxed sm:text-xs">
          {price ? `Rs. ${price.min} - Rs. ${price.max}` : 'Free'}
        </span>
        <span className="text-sm text-muted">{status.detail}</span>
      </p>
    </RetroCard>
  );
}
