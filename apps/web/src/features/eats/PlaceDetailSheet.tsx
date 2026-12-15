import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import PixelIcon from '../../components/PixelIcon';
import RetroButton from '../../components/RetroButton';
import type { Place } from '../../lib/mockPlaces';
import {
  CATEGORY_LABELS,
  dayName,
  formatHourRange,
  getPlaceStatus,
  getPriceRange,
  groupWeekHours,
} from '../../lib/placeDetails';
import { getPlaceSprite } from './placeSprites';

// Matches the exit animations in index.css so the dialog leaves the top layer
// only once the sheet has slid away.
const EXIT_MS = 200;
const LORE_NOTICE = 'Coming soon. Lore and photos go to a moderator before they are posted.';
const GAME_NOTICE = 'Coming soon. In-game teleport arrives in Week 2.';

interface PlaceDetailSheetProps {
  place: Place;
  now: Date;
  onClose: () => void;
}

export default function PlaceDetailSheet({ place, now, onClose }: PlaceDetailSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pressedBackdrop = useRef(false);
  const [closing, setClosing] = useState(false);
  const [notice, setNotice] = useState('');
  const [footerNotice, setFooterNotice] = useState('');
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Lock the page behind the sheet. The body is padded by the scrollbar's
    // width so taking it away does not shift the layout.
    const { body, documentElement } = document;
    const previousOverflow = documentElement.style.overflow;
    const previousPadding = body.style.paddingRight;
    documentElement.style.overflow = 'hidden';
    body.style.paddingRight = `${window.innerWidth - documentElement.clientWidth}px`;

    if (!dialog.open) dialog.showModal();
    panelRef.current?.focus();

    return () => {
      documentElement.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
    };
  }, []);

  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => dialogRef.current?.close(), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [closing]);

  function requestClose() {
    if (closing) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dialogRef.current?.close();
      return;
    }
    setClosing(true);
  }

  function handleCancel(event: SyntheticEvent<HTMLDialogElement>) {
    // Escape is routed through requestClose so the exit animation still plays.
    event.preventDefault();
    requestClose();
  }

  // Only a press that starts on the backdrop closes the sheet, so selecting
  // text in the panel and releasing outside does not dismiss it.
  function trackBackdrop(event: PointerEvent<HTMLDivElement>) {
    pressedBackdrop.current = event.target === event.currentTarget;
  }

  function closeFromBackdrop(event: MouseEvent<HTMLDivElement>) {
    if (pressedBackdrop.current && event.target === event.currentTarget) requestClose();
  }

  function showOnMap() {
    window.open(
      `https://www.google.com/maps?q=${place.latitude},${place.longitude}`,
      '_blank',
      'noopener,noreferrer',
    );
  }

  const status = getPlaceStatus(place, now);
  const today = place.hours.find((hour) => hour.dayOfWeek === now.getDay());
  const price = getPriceRange(place);
  const statusClass = status.isOpen ? 'text-open-green' : 'text-closed-red';

  return (
    <dialog
      ref={dialogRef}
      className={closing ? 'place-sheet is-closing' : 'place-sheet'}
      aria-modal="true"
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClose={onClose}
    >
      <div className="place-sheet-stage" onPointerDown={trackBackdrop} onClick={closeFromBackdrop}>
        <div ref={panelRef} tabIndex={-1} className="place-sheet-panel">
          <header className="place-sheet-head">
            <img className="sprite w-12 shrink-0" src={getPlaceSprite(place)} alt="" />
            <p className="flex min-w-0 flex-wrap items-center gap-2">
              <span className="badge text-ink">{CATEGORY_LABELS[place.category]}</span>
              <span className="text-sm text-muted">{place.zone}</span>
            </p>
            <RetroButton aria-label="Close" className="aspect-square p-0" onClick={requestClose}>
              <CloseIcon />
            </RetroButton>
          </header>

          <div className="place-sheet-body">
            <h2 id={titleId} className="text-sm sm:text-base">
              {place.name}
            </h2>
            <p className="mt-3 flex flex-wrap gap-2">
              <span className={`badge ${statusClass}`}>
                <span aria-hidden="true" className="mr-1 inline-block size-1.5 bg-current" />
                {status.isOpen ? 'Open' : 'Closed'}
              </span>
              <span className="badge text-ink">
                {price ? `Rs. ${price.min} - Rs. ${price.max}` : 'Free'}
              </span>
              {place.isLateNight && <span className="badge text-gold-xp">Late night</span>}
            </p>
            <p className="mt-4 text-muted">{place.description}</p>

            <SheetSection icon="pin" title="Find it">
              <p className="mt-3 font-medium">{place.address}</p>
              <p className="mt-1 text-sm text-muted">
                {place.zone} · {place.latitude.toFixed(4)}, {place.longitude.toFixed(4)}
              </p>
            </SheetSection>

            <SheetSection
              icon={place.isLateNight ? 'moon' : 'sun'}
              title={`Today · ${dayName(now.getDay())}`}
            >
              <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                {today ? (
                  <>
                    <span className="font-pixel text-xs sm:text-sm">{formatHourRange(today)}</span>
                    {today.crossesMidnight && <span className="badge text-muted">Next day</span>}
                  </>
                ) : (
                  <span>No hours listed for today.</span>
                )}
                <span className={`text-sm font-semibold ${statusClass}`}>{status.detail}</span>
              </p>
              <dl className="mt-3 space-y-1 text-sm">
                {groupWeekHours(place).map((group) => {
                  const isToday = group.days.includes(now.getDay());
                  return (
                    <div
                      key={group.label}
                      className={`flex justify-between gap-4 px-2 py-0.5 ${isToday ? 'bg-sky/60 font-semibold' : 'text-muted'}`}
                    >
                      <dt>{group.label}</dt>
                      <dd>{group.hour ? formatHourRange(group.hour) : '—'}</dd>
                    </div>
                  );
                })}
              </dl>
            </SheetSection>

            {place.items.length > 0 && (
              <SheetSection
                icon="eats"
                title="Menu"
                aside={`${place.items.length} ${place.items.length === 1 ? 'item' : 'items'}`}
              >
                <ul className="mt-3 space-y-2">
                  {place.items.map((item) => (
                    <li key={item.id} className="flex items-center gap-3">
                      <span
                        className={`veg-dot${item.isVeg ? '' : ' is-non-veg'}`}
                        role="img"
                        aria-label={item.isVeg ? 'Vegetarian' : 'Non-vegetarian'}
                      />
                      <span className="min-w-0 flex-1">
                        {item.isPopular && (
                          <span className="mr-1 text-gold-xp" title="Popular">
                            ★<span className="sr-only">Popular: </span>
                          </span>
                        )}
                        {item.name}
                      </span>
                      <span className="font-pixel text-[10px]">Rs. {item.priceInr}</span>
                    </li>
                  ))}
                </ul>
              </SheetSection>
            )}

            <SheetSection icon="explore" title="Campus Lore">
              <div className="mt-3 bg-surface p-4">
                <p className="text-sm text-muted">
                  No lore yet. Stories and photos from students show up here.
                </p>
                <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1">
                  <RetroButton onClick={() => setNotice(LORE_NOTICE)}>Add Lore</RetroButton>
                  <RetroButton onClick={() => setNotice(LORE_NOTICE)}>Add Photo</RetroButton>
                </div>
                {notice && (
                  <p role="status" className="mt-3 text-sm text-open-green">
                    {notice}
                  </p>
                )}
              </div>
            </SheetSection>
          </div>

          <footer className="place-sheet-foot">
            <div className="grid gap-2 sm:grid-cols-2">
              <RetroButton variant="primary" className="gap-2 px-2" onClick={showOnMap}>
                <PixelIcon name="map" /> Show on Map
              </RetroButton>
              <RetroButton className="gap-2 px-2" onClick={() => setFooterNotice(GAME_NOTICE)}>
                <PixelIcon name="arrow" /> Visit in Game
              </RetroButton>
            </div>
            {footerNotice && (
              <p role="status" className="mt-2 text-center text-xs text-open-green">
                {footerNotice}
              </p>
            )}
          </footer>
        </div>
      </div>
    </dialog>
  );
}

function SheetSection({
  icon,
  title,
  aside,
  children,
}: {
  icon: ComponentProps<typeof PixelIcon>['name'];
  title: string;
  aside?: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-6">
      <h3 className="flex items-center gap-2 border-b-2 border-dashed border-(--shadow) pb-2 text-[10px] uppercase text-muted">
        <PixelIcon name={icon} />
        {title}
        {aside && (
          <span className="ml-auto font-body text-xs font-normal normal-case">{aside}</span>
        )}
      </h3>
      {children}
    </section>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 16 16"
      fill="currentColor"
      shapeRendering="crispEdges"
    >
      <path d="M2 2h2v2H2zM4 4h2v2H4zM6 6h2v2H6zM8 8h2v2H8zM10 10h2v2h-2zM10 2h2v2h-2zM8 4h2v2H8zM4 8h2v2H4zM2 10h2v2H2z" />
    </svg>
  );
}
