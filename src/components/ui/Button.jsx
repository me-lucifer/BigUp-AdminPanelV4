import { cn } from '../../lib/cn.js';

const variants = {
  primary: 'bg-brand-light hover:bg-brand-mid text-white shadow-glow-brand/50',
  secondary: 'bg-ink-raised hover:bg-ink-hairline text-fg-primary border border-ink-border',
  ghost: 'hover:bg-ink-raised text-fg-secondary hover:text-fg-primary',
  danger: 'bg-accent-red/90 hover:bg-accent-red text-white',
  boost: 'bg-accent-gold hover:bg-accent-gold/90 text-black font-semibold shadow-glow-boost',
};

const sizes = {
  xs: 'h-7 px-2 text-xs',
  sm: 'h-8 px-3 text-xs',
  md: 'h-9 px-4 text-sm',
  lg: 'h-11 px-6 text-base',
};

export function Button({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  className,
  children,
  icon: Icon,
  ...rest
}) {
  return (
    <Tag
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      {...rest}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </Tag>
  );
}
