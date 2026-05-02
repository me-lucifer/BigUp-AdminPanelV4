import { Search } from 'lucide-react';
import { cn } from '../../lib/cn.js';

export function FilterBar({ children, onSearchChange, searchPlaceholder = 'Rechercher...', className }) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-3 mb-4 p-3 bg-ink-surface rounded-xl border border-ink-hairline',
        className
      )}
    >
      {onSearchChange && (
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-fg-muted" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-3 h-9 text-sm bg-ink-raised border border-ink-border rounded-lg text-fg-primary placeholder-fg-muted focus:ring-2 focus:ring-brand-light focus:border-brand-light outline-none"
          />
        </div>
      )}
      {children}
    </div>
  );
}

export function Select({ value, onChange, options, className }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        'h-9 px-3 text-sm bg-ink-raised border border-ink-border rounded-lg text-fg-primary focus:ring-2 focus:ring-brand-light focus:border-brand-light outline-none',
        className
      )}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
