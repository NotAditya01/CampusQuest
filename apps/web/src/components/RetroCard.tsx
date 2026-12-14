import { Children, type HTMLAttributes, type ReactNode } from 'react';

export type RetroCardVariant = 'default' | 'muted' | 'accent' | 'dashed';
export type RetroBadgeTone = 'default' | 'open' | 'closed' | 'xp' | 'accent';
export type RetroCardHeading = 'h1' | 'h2' | 'h3' | 'h4';

export interface RetroCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  as?: 'div' | 'article' | 'section';
  headingAs?: RetroCardHeading;
  title?: ReactNode;
  subtitle?: ReactNode;
  badge?: ReactNode;
  badgeTone?: RetroBadgeTone;
  actions?: ReactNode;
  variant?: RetroCardVariant;
  rounded?: boolean;
  children?: ReactNode;
}

const VARIANT_CLASS: Record<RetroCardVariant, string> = {
  default: '',
  muted: 'cq-pixel-card--muted',
  accent: 'cq-pixel-card--accent',
  dashed: 'cq-pixel-card--dashed',
};

const BADGE_TONE_CLASS: Record<RetroBadgeTone, string> = {
  default: 'cq-badge--default',
  open: 'cq-badge--open',
  closed: 'cq-badge--closed',
  xp: 'cq-badge--xp',
  accent: 'cq-badge--accent',
};

function hasRenderableValue(node: ReactNode): boolean {
  return node !== undefined && node !== null && typeof node !== 'boolean' && node !== '';
}

export default function RetroCard({
  as = 'div',
  headingAs = 'h2',
  title,
  subtitle,
  badge,
  badgeTone = 'default',
  actions,
  variant = 'default',
  rounded = false,
  className = '',
  children,
  ...rest
}: RetroCardProps) {
  const Component = as;
  const Heading = headingAs;

  const showBadge = hasRenderableValue(badge);
  const showTitle = hasRenderableValue(title);
  const showSubtitle = hasRenderableValue(subtitle);
  const showActions = hasRenderableValue(actions);
  const showHeader = showBadge || showTitle || showSubtitle || showActions;
  const hasBody = Children.toArray(children).length > 0;

  const classes = [
    'nes-container',
    'cq-pixel-card',
    rounded ? 'is-rounded' : '',
    VARIANT_CLASS[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...rest}>
      {showHeader && (
        <div
          className={`flex flex-wrap items-start justify-between gap-2 ${hasBody ? 'mb-3' : ''}`}
        >
          <div className="min-w-0 flex-1">
            {showBadge && (
              <span
                className={`cq-badge ${BADGE_TONE_CLASS[badgeTone]} ${
                  showTitle || showSubtitle ? 'mb-2' : ''
                }`}
              >
                {badge}
              </span>
            )}
            {showTitle && (
              <Heading className="font-pixel text-sm leading-relaxed break-words text-[var(--cq-text)] sm:text-base">
                {title}
              </Heading>
            )}
            {showSubtitle && <p className="mt-1 text-sm text-[var(--cq-text-muted)]">{subtitle}</p>}
          </div>
          {showActions && (
            <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
          )}
        </div>
      )}
      {children}
    </Component>
  );
}
