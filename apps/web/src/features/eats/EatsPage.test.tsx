import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { mockPlaces } from '../../lib/mockPlaces';
import EatsPage from './EatsPage';
import PlaceDetailSheet from './PlaceDetailSheet';

const canteen = mockPlaces.find((place) => place.slug === 'bh1-nescafe-night-canteen');
const library = mockPlaces.find((place) => place.slug === 'iiita-central-library-night-room');
if (!canteen || !library) {
  throw new Error('The seed places are missing from the mock places');
}

// Place names such as "BH-1 Nescafe & Night Canteen" arrive HTML-escaped.
const escaped = (text: string) => text.replaceAll('&', '&amp;');

describe('EatsPage', () => {
  const html = renderToStaticMarkup(<EatsPage />);

  it('lists every mock place behind a button that opens the sheet', () => {
    expect(html).toContain('Campus &amp; Jhalwa Eats');
    for (const place of mockPlaces) {
      expect(html).toContain(escaped(place.name));
    }
    expect(html.match(/aria-haspopup="dialog"/g)).toHaveLength(mockPlaces.length);
  });

  it('tags each card with its category, price band and open state', () => {
    expect(html).toContain('Boys Hostel Zone');
    expect(html).toContain('Rs. 30 - Rs. 50');
    expect(html).toContain('Free');
    expect(html.match(/>Open<|>Closed</g)).toHaveLength(mockPlaces.length);
  });

  it('offers a category filter covering every category', () => {
    expect(html).toContain('aria-label="Filter by category"');
    for (const label of ['All', 'Food', 'Study', 'Essentials', 'Hangout', 'Campus']) {
      expect(html).toContain(`>${label}</button>`);
    }
  });
});

describe('PlaceDetailSheet', () => {
  it('renders as a labelled modal with address, hours, menu and placeholder actions', () => {
    // A Tuesday evening, while the canteen is open.
    const html = renderToStaticMarkup(
      <PlaceDetailSheet place={canteen} now={new Date(2026, 0, 6, 19, 0)} onClose={() => {}} />,
    );

    expect(html).toContain('<dialog');
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain('aria-label="Close"');
    expect(html).toContain('Near Boys Hostel 1, IIIT Allahabad');
    expect(html).toContain('Today · Tue');
    expect(html).toContain('6:00 PM – 3:30 AM');
    expect(html).toContain('Till 3:30 AM');
    expect(html).toContain('Cheese Masala Maggi');
    expect(html).toContain('Rs. 45');
    expect(html).toContain('aria-label="Vegetarian"');
    for (const label of ['Campus Lore', 'Add Lore', 'Add Photo', 'Show on Map', 'Visit in Game']) {
      expect(html).toContain(label);
    }
  });

  it('says so when a place lists no hours or menu for the day', () => {
    // The library only lists Monday to Friday.
    const html = renderToStaticMarkup(
      <PlaceDetailSheet place={library} now={new Date(2026, 0, 10, 10, 0)} onClose={() => {}} />,
    );

    expect(html).toContain('Today · Sat');
    expect(html).toContain('No hours listed for today.');
    expect(html).not.toContain('>Menu<');
  });
});
