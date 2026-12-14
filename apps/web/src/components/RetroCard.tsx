import type { HTMLAttributes, ReactNode } from 'react';

export type RetroCardVariant = 'default' | 'muted' | 'accent' | 'dashed';
export type RetroBadgeTone = 'default' | 'open' | 'closed' | 'xp' | 'accent';

export interface RetroCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  as?: 'div' | 'article' | 'section';
  title?: ReactNode;
  subtitle?: ReactNode;
  badge?: ReactNode;
  badgeTone?: RetroBadgeTone;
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

export default function RetroCard({
  as = 'div',
  title,
  subtitle,
  badge,
  badgeTone = 'default',
  variant = 'default',
  rounded = false,
  className = '',
  children,
  ...rest
}: RetroCardProps) {
  const Component = as;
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
      {(badge !== undefined || title !== undefined || subtitle !== undefined) && (
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            {badge !== undefined && (
              <span className={`cq-badge ${BADGE_TONE_CLASS[badgeTone]} mb-2`}>{badge}</span>
            )}
            {title !== undefined && (
              <h2 className="font-pixel text-sm leading-relaxed text-[var(--cq-text)] sm:text-base">
                {title}
              </h2>
            )}
            {subtitle !== undefined && (
              <p className="mt-1 text-sm text-[var(--cq-text-muted)]">{subtitle}</p>
            )}
          </div>
        </div>
      )}
      {children}
    </Component>
  );
}
