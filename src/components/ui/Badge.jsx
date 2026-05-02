import { cn } from '../../lib/cn.js';

const statusMap = {
  // greens
  active: 'bg-accent-green/10 text-accent-green border-accent-green/30',
  completed: 'bg-accent-green/10 text-accent-green border-accent-green/30',
  verified: 'bg-accent-green/10 text-accent-green border-accent-green/30',
  resolved: 'bg-accent-green/10 text-accent-green border-accent-green/30',
  published: 'bg-accent-green/10 text-accent-green border-accent-green/30',
  // ambers
  pending: 'bg-accent-gold/10 text-accent-gold border-accent-gold/30',
  pending_review: 'bg-accent-gold/10 text-accent-gold border-accent-gold/30',
  draft: 'bg-fg-muted/10 text-fg-muted border-fg-muted/30',
  in_progress: 'bg-accent-gold/10 text-accent-gold border-accent-gold/30',
  open: 'bg-accent-gold/10 text-accent-gold border-accent-gold/30',
  // blues
  interview: 'bg-accent-blue/10 text-accent-blue border-accent-blue/30',
  expert: 'bg-brand-light/15 text-brand-light border-brand-light/30',
  // reds
  rejected: 'bg-accent-red/10 text-accent-red border-accent-red/30',
  failed: 'bg-accent-red/10 text-accent-red border-accent-red/30',
  deleted: 'bg-accent-red/10 text-accent-red border-accent-red/30',
  suspended: 'bg-accent-red/10 text-accent-red border-accent-red/30',
  // greys
  inactive: 'bg-fg-muted/10 text-fg-muted border-fg-muted/30',
  expired: 'bg-fg-muted/10 text-fg-muted border-fg-muted/30',
  closed: 'bg-fg-muted/10 text-fg-muted border-fg-muted/30',
  wontfix: 'bg-fg-muted/10 text-fg-muted border-fg-muted/30',
  // gold (boost / premium)
  boosted: 'bg-accent-gold/15 text-accent-gold border-accent-gold/40',
  premium: 'bg-accent-gold/15 text-accent-gold border-accent-gold/40',
  // severities
  critical: 'bg-accent-red/15 text-accent-red border-accent-red/40',
  high: 'bg-accent-rose/10 text-accent-rose border-accent-rose/30',
  medium: 'bg-accent-gold/10 text-accent-gold border-accent-gold/30',
  low: 'bg-accent-blue/10 text-accent-blue border-accent-blue/30',
};

export function Badge({ status, children, className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        statusMap[status] || statusMap.inactive,
        className
      )}
    >
      {children}
    </span>
  );
}
