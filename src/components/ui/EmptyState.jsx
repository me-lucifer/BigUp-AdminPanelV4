import { Inbox, CheckCircle2 } from 'lucide-react';

export function EmptyState({ title, subtitle, icon: Icon = Inbox, variant = 'neutral' }) {
  const colorMap = {
    neutral: 'text-fg-muted',
    success: 'text-accent-green',
  };
  const Chosen = variant === 'success' ? CheckCircle2 : Icon;
  return (
    <div className="py-16 flex flex-col items-center text-center">
      <Chosen className={`w-10 h-10 ${colorMap[variant]}`} />
      <div className="mt-3 text-fg-primary font-semibold text-sm">{title}</div>
      {subtitle && <div className="mt-1 text-xs text-fg-secondary max-w-sm">{subtitle}</div>}
    </div>
  );
}
