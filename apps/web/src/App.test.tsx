import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import App from './App';
import RetroButton from './components/RetroButton';
import RetroCard from './components/RetroCard';

describe('App shell and 5-tab routing', () => {
  it('renders the application heading and hides Admin tab for student role', () => {
    const html = renderToStaticMarkup(<App initialPath="/explore" initialRole="student" />);
    expect(html).toContain('CampusQuest: Jhalwa Edition');
    expect(html).toContain('Explore Jhalwa');
    expect(html).toContain('/map');
    expect(html).toContain('/eats');
    expect(html).toContain('/profile');
    expect(html).not.toContain('href="/admin"');
  });

  it('shows Admin tab and renders Moderator Console when role is moderator', () => {
    const html = renderToStaticMarkup(<App initialPath="/admin" initialRole="moderator" />);
    expect(html).toContain('href="/admin"');
    expect(html).toContain('Moderator Console');
  });

  it('redirects non-moderator /admin route safely to Explore', () => {
    const html = renderToStaticMarkup(<App initialPath="/admin" initialRole="student" />);
    expect(html).toContain('Explore Jhalwa');
    expect(html).not.toContain('Moderator Console');
  });

  it('renders Map, Eats, and Profile routes cleanly', () => {
    expect(renderToStaticMarkup(<App initialPath="/map" />)).toContain('Interactive Campus Map');
    expect(renderToStaticMarkup(<App initialPath="/eats" />)).toContain('Campus &amp; Jhalwa Eats');
    expect(renderToStaticMarkup(<App initialPath="/profile" />)).toContain('Explorer Profile');
  });

  it('supports day and night data-theme attributes and theme toggle button', () => {
    const dayHtml = renderToStaticMarkup(<App initialPath="/explore" initialTheme="day" />);
    const nightHtml = renderToStaticMarkup(<App initialPath="/explore" initialTheme="night" />);
    expect(dayHtml).toContain('data-theme="day"');
    expect(dayHtml).toContain('Switch to night theme');
    expect(nightHtml).toContain('data-theme="night"');
    expect(nightHtml).toContain('Switch to day theme');
  });
});

describe('RetroCard and RetroButton components', () => {
  it('renders RetroCard with pixel container, semantic badge, and title', () => {
    const html = renderToStaticMarkup(
      <RetroCard title="Quest Log" badge="OPEN" badgeTone="open" variant="accent">
        <p>Find the library shortcut.</p>
      </RetroCard>,
    );
    expect(html).toContain('nes-container');
    expect(html).toContain('cq-pixel-card--accent');
    expect(html).toContain('cq-badge--open');
    expect(html).toContain('Quest Log');
  });

  it('renders RetroButton variants and disabled state', () => {
    const primary = renderToStaticMarkup(<RetroButton variant="primary">Go</RetroButton>);
    const disabled = renderToStaticMarkup(
      <RetroButton variant="error" disabled>
        Locked
      </RetroButton>,
    );
    expect(primary).toContain('nes-btn');
    expect(primary).toContain('is-primary');
    expect(disabled).toContain('is-error');
    expect(disabled).toContain('is-disabled');
    expect(disabled).toContain('disabled=""');
  });
});
