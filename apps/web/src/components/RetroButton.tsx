import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type RetroButtonVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';
export type RetroButtonSize = 'sm' | 'md' | 'lg';

export interface RetroButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: RetroButtonVariant;
  size?: RetroButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

const VARIANT_CLASS: Record<RetroButtonVariant, string> = {
  default: '',
  primary: 'is-primary',
  success: 'is-success',
  warning: 'is-warning',
  error: 'is-error',
};

const SIZE_CLASS: Record<RetroButtonSize, string> = {
  sm: 'cq-pixel-btn--sm',
  md: '',
  lg: 'cq-pixel-btn--lg',
};

export default function RetroButton({
  variant = 'default',
  size = 'md',
  fullWidth = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
  ...rest
}: RetroButtonProps) {
  const classes = [
    'nes-btn',
    'cq-pixel-btn',
    VARIANT_CLASS[variant],
    SIZE_CLASS[size],
    disabled ? 'is-disabled' : '',
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} disabled={disabled} className={classes} {...rest}>
      {children}
    </button>
  );
}
