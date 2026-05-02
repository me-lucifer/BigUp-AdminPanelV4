import { cn } from '../../lib/cn.js';
import { ArrowUp, ArrowDown } from 'lucide-react';

export function KpiCard({ label, value, delta, icon: Icon, color = 'brand', hero = false }) {
  const colorMap = {
    brand: 'bg-brand-light/15 text-brand-light',
    green: 'bg-accent-green/15 text-accent-green',
    gold: 'bg-accent-gold/15 text-accent-gold',
    blue: 'bg-accent-blue/15 text-accent-blue',
    red: 'bg-accent-red/15 text-accent-red',
  };
  const isUp = delta >= 0;
  return (
    <div
      className={cn(
        'bg-ink-surface rounded-xl border border-ink-hairline p-5 shadow-card flex items-start gap-4',
        hero && 'ring-1 ring-brand-light/40 shadow-glow-brand'
      )}
    >
      {Icon && (
        <div className={cn('rounded-lg w-12 h-12 flex items-center justify-center shrink-0', colorMap[color])}>
          <Icon className="w-6 h-6" />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="text-kpi-label uppercase tracking-widest text-fg-secondary font-semibold">{label}</div>
        <div className={cn('font-bold text-fg-primary mt-1', hero ? 'text-4xl' : 'text-kpi-value')}>{value}</div>
        {typeof delta === 'number' && (
          <div
            className={cn(
              'mt-1 text-kpi-delta inline-flex items-center gap-1',
              isUp ? 'text-accent-green' : 'text-accent-red'
            )}
          >
            {isUp ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
            {Math.abs(delta).toFixed(1)}%
          </div>
        )}
      </div>
    </div>
  );
}
