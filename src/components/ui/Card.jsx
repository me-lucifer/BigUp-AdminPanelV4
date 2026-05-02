import { cn } from '../../lib/cn.js';

export function Card({ className, children, elevated = false, ...rest }) {
  return (
    <div
      className={cn(
        'rounded-xl border border-ink-hairline shadow-card',
        elevated ? 'bg-ink-raised' : 'bg-ink-surface',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, action, className }) {
  return (
    <div className={cn('flex items-start justify-between p-5 border-b border-ink-hairline', className)}>
      <div>
        <h3 className="text-base font-semibold text-fg-primary">{title}</h3>
        {subtitle && <p className="text-xs text-fg-secondary mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function CardBody({ className, children }) {
  return <div className={cn('p-5', className)}>{children}</div>;
}
