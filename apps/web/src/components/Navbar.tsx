export type TabId = 'explore' | 'map' | 'eats' | 'profile' | 'admin';
export type UserRole = 'student' | 'moderator';
export type ThemeMode = 'day' | 'night';

export interface NavItem {
  id: TabId;
  label: string;
  path: `/${TabId}`;
  moderatorOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'explore', label: 'Explore', path: '/explore' },
  { id: 'map', label: 'Map', path: '/map' },
  { id: 'eats', label: 'Eats', path: '/eats' },
  { id: 'profile', label: 'Profile', path: '/profile' },
  { id: 'admin', label: 'Admin', path: '/admin', moderatorOnly: true },
];

interface NavbarProps {
  appName: string;
  activeTab: TabId;
  role: UserRole;
  theme?: ThemeMode;
  onNavigate: (path: `/${TabId}`) => void;
  onRoleChange: (role: UserRole) => void;
  onToggleTheme?: () => void;
}

function ThemeIcon({ theme }: { theme: ThemeMode }) {
  if (theme === 'day') {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="currentColor"
        className="h-3.5 w-3.5 shrink-0"
        aria-hidden="true"
      >
        <rect x="5" y="5" width="6" height="6" />
        <rect x="7" y="1" width="2" height="2" />
        <rect x="7" y="13" width="2" height="2" />
        <rect x="1" y="7" width="2" height="2" />
        <rect x="13" y="7" width="2" height="2" />
        <rect x="3" y="3" width="2" height="2" />
        <rect x="11" y="3" width="2" height="2" />
        <rect x="3" y="11" width="2" height="2" />
        <rect x="11" y="11" width="2" height="2" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <path d="M7 2h4v2H9v2H7v4h2v2h2v2H7v-2H5v-2H3V6h2V4h2V2z" />
      <rect x="11" y="5" width="2" height="2" />
    </svg>
  );
}

function TabIcon({ id }: { id: TabId }) {
  const cls = 'h-4 w-4 shrink-0';
  switch (id) {
    case 'explore':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" />
          <polygon points="15 9 13 13 9 15 11 11 15 9" />
        </svg>
      );
    case 'map':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
          <line x1="9" y1="3" x2="9" y2="18" />
          <line x1="15" y1="6" x2="15" y2="21" />
        </svg>
      );
    case 'eats':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <path d="M4 3v7a4 4 0 0 0 8 0V3" />
          <line x1="8" y1="3" x2="8" y2="21" />
          <path d="M18 3v18" />
          <path d="M18 3c2 2 2 6 0 8" />
        </svg>
      );
    case 'profile':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <rect x="8" y="4" width="8" height="8" />
          <path d="M4 20v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2" />
        </svg>
      );
    case 'admin':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          className={cls}
          aria-hidden="true"
        >
          <path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z" />
        </svg>
      );
  }
}

export default function Navbar({
  appName,
  activeTab,
  role,
  theme = 'day',
  onNavigate,
  onRoleChange,
  onToggleTheme,
}: NavbarProps) {
  const visibleItems = NAV_ITEMS.filter((item) => !item.moderatorOnly || role === 'moderator');

  return (
    <>
      <header className="sticky top-0 z-30 border-b-[3px] border-[var(--cq-border)] bg-[var(--cq-surface)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
          <a
            href="/explore"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/explore');
            }}
            className="flex min-w-0 items-center gap-2.5 text-[var(--cq-text)] no-underline"
          >
            <span
              className="font-pixel inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[var(--cq-border)] bg-[var(--cq-gold-bg)] text-[10px] text-[var(--cq-gold-xp)]"
              style={{ boxShadow: '2px 2px 0 0 var(--cq-shadow)' }}
              aria-hidden="true"
            >
              CQ
            </span>
            <h1 className="font-pixel truncate text-[10px] leading-tight sm:text-xs">{appName}</h1>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {visibleItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`inline-flex items-center gap-1.5 border-2 px-2.5 py-1.5 text-xs font-semibold no-underline transition-colors ${
                    isActive
                      ? 'border-[var(--cq-border)] bg-[var(--cq-accent-soft)] text-[var(--cq-accent)]'
                      : 'border-transparent text-[var(--cq-text-muted)] hover:border-[var(--cq-border-subtle)] hover:bg-[var(--cq-surface-muted)] hover:text-[var(--cq-text)]'
                  }`}
                >
                  <TabIcon id={item.id} />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'day' ? 'night' : 'day'} theme`}
                aria-pressed={theme === 'night'}
                className="font-pixel inline-flex h-8 min-w-8 items-center justify-center gap-1.5 border-2 border-[var(--cq-border)] bg-[var(--cq-surface-muted)] px-2 text-[9px] text-[var(--cq-text)] transition-colors hover:bg-[var(--cq-gold-bg)]"
                style={{ boxShadow: '2px 2px 0 0 var(--cq-shadow)' }}
              >
                <ThemeIcon theme={theme} />
                <span className="hidden sm:inline">{theme === 'day' ? 'Day' : 'Night'}</span>
              </button>
            )}

            <div
              className="flex h-8 shrink-0 items-center border-2 border-[var(--cq-border)] bg-[var(--cq-surface-muted)] p-0.5 text-[11px]"
              style={{ boxShadow: '2px 2px 0 0 var(--cq-shadow)' }}
              role="group"
              aria-label="Active role preview"
            >
              <button
                type="button"
                aria-pressed={role === 'student'}
                onClick={() => onRoleChange('student')}
                className={`h-full px-2 font-semibold transition-colors ${
                  role === 'student'
                    ? 'bg-[var(--cq-surface)] text-[var(--cq-text)]'
                    : 'text-[var(--cq-text-muted)] hover:text-[var(--cq-text)]'
                }`}
              >
                Student
              </button>
              <button
                type="button"
                aria-pressed={role === 'moderator'}
                onClick={() => onRoleChange('moderator')}
                className={`h-full px-2 font-semibold transition-colors ${
                  role === 'moderator'
                    ? 'bg-[var(--cq-accent)] text-[var(--cq-accent-text)]'
                    : 'text-[var(--cq-text-muted)] hover:text-[var(--cq-text)]'
                }`}
              >
                Mod
              </button>
            </div>
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t-[3px] border-[var(--cq-border)] bg-[var(--cq-surface)] md:hidden"
      >
        <div
          className={`mx-auto grid max-w-md ${
            visibleItems.length === 5 ? 'grid-cols-5' : 'grid-cols-4'
          }`}
        >
          {visibleItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.path);
                }}
                className={`flex min-w-0 flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-semibold no-underline transition-colors ${
                  isActive
                    ? 'bg-[var(--cq-accent-soft)] text-[var(--cq-accent)]'
                    : 'text-[var(--cq-text-muted)] hover:text-[var(--cq-text)]'
                }`}
              >
                <TabIcon id={item.id} />
                <span className="truncate">{item.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
