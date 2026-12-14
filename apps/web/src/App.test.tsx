import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import App from './App';
import RetroButton from './components/RetroButton';
import RetroCard from './components/RetroCard';

describe('App shell and 5-tab routing', () => {
  it('renders the application heading and hides Admin tab for student role', () => {
    const html = renderToStaticMarkup(<App initialPath="/explore" initialRole="student" />);
    expect(html).toContain('<h1');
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
    expect(html).toContain('aria-current="page"');
    expect(html).toContain('aria-pressed="true"');
  });

  it('redirects non-moderator /admin route and unknown routes safely to Explore', () => {
    const adminBlocked = renderToStaticMarkup(<App initialPath="/admin" initialRole="student" />);
    expect(adminBlocked).toContain('Explore Jhalwa');
    expect(adminBlocked).not.toContain('Moderator Console');

    const unknownRoute = renderToStaticMarkup(<App initialPath="/non-existent" />);
    expect(unknownRoute).toContain('Explore Jhalwa');
  });

  it('renders Map, Eats, and Profile routes with semantic headings cleanly', () => {
    const exploreHtml = renderToStaticMarkup(<App initialPath="/explore" />);
    expect(exploreHtml).toContain('<h2');
    expect(exploreHtml).toContain('<h3');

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
  it('renders RetroCard variants, rounded frames, semantic badges, and actions slot', () => {
    const html = renderToStaticMarkup(
      <RetroCard
        as="article"
        headingAs="h3"
        title="Quest Log"
        subtitle="Walk to Library"
        badge="OPEN"
        badgeTone="open"
        variant="accent"
        rounded
        actions={<RetroButton size="sm">Track</RetroButton>}
      >
        <p>Find the library shortcut.</p>
      </RetroCard>,
    );
    expect(html).toMatch(/^<article\b/);
    expect(html).toContain('<h3');
    expect(html).toContain('nes-container');
    expect(html).toContain('is-rounded');
    expect(html).toContain('cq-pixel-card--accent');
    expect(html).toContain('cq-badge--open');
    expect(html).toContain('Quest Log');
    expect(html).toContain('Walk to Library');
    expect(html).toContain('Track');
    expect(html).toContain('mb-3');
  });

  it('omits bottom header spacing when RetroCard has no body children', () => {
    const html = renderToStaticMarkup(
      <RetroCard variant="dashed" badge="/map" badgeTone="xp" title="Map Hero" />,
    );
    expect(html).toContain('cq-pixel-card--dashed');
    expect(html).toContain('cq-badge--xp');
    expect(html).not.toContain('mb-3');
  });

  it('renders RetroButton variants, sizes, fullWidth, loading, and disabled states', () => {
    const primary = renderToStaticMarkup(
      <RetroButton variant="primary" size="lg" fullWidth>
        Go
      </RetroButton>,
    );
    const disabled = renderToStaticMarkup(
      <RetroButton variant="error" size="sm" disabled>
        Locked
      </RetroButton>,
    );
    const loading = renderToStaticMarkup(
      <RetroButton variant="success" type="submit" loading>
        Saving
      </RetroButton>,
    );

    expect(primary).toContain('type="button"');
    expect(primary).toContain('nes-btn');
    expect(primary).toContain('is-primary');
    expect(primary).toContain('cq-pixel-btn--lg');
    expect(primary).toContain('w-full');

    expect(disabled).toContain('is-error');
    expect(disabled).toContain('cq-pixel-btn--sm');
    expect(disabled).toContain('is-disabled');
    expect(disabled).toContain('disabled=""');

    expect(loading).toContain('type="submit"');
    expect(loading).toContain('is-success');
    expect(loading).toContain('is-disabled');
    expect(loading).toContain('disabled=""');
    expect(loading).toContain('aria-busy="true"');
  });
});
