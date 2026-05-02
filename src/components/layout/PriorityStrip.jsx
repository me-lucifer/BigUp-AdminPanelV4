// Sally's "Priority Strip" — amber/red alert zone under KPI cards.
// Invisible when healthy; reveals only what needs attention.

import { AlertTriangle, Flag, MessageSquare, Bug, Briefcase, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { usePendingQueue } from '../../hooks/useData.js';

export function PriorityStrip() {
  const { t } = useTranslation();
  const { data: q } = usePendingQueue();
  const visible = [
    { key: 'pending_jobs', count: q.jobs, icon: Briefcase, to: '/opportunities', color: 'text-accent-gold' },
    { key: 'pending_recruiters', count: q.recruiters, icon: Users, to: '/users', color: 'text-accent-gold' },
    { key: 'flagged_convs', count: q.conversations, icon: MessageSquare, to: '/moderation', color: 'text-accent-rose' },
    { key: 'content_flags', count: q.contentFlags, icon: Flag, to: '/moderation', color: 'text-accent-rose' },
    { key: 'bug_reports', count: q.bugReports, icon: Bug, to: '/bugs', color: 'text-accent-red' },
  ].filter((it) => it.count > 0);

  if (!visible.length) return null;

  return (
    <div className="mb-6 rounded-xl border border-accent-gold/30 bg-gradient-to-r from-accent-gold/5 to-transparent p-4">
      <div className="flex items-center gap-2 mb-3">
        <AlertTriangle className="w-4 h-4 text-accent-gold" />
        <span className="text-xs font-semibold text-fg-primary uppercase tracking-wider">
          {t('priority.heading')}
        </span>
      </div>
      <div className="flex flex-wrap gap-3">
        {visible.map((it) => {
          const Icon = it.icon;
          return (
            <Link
              key={it.key}
              to={it.to}
              className="group flex items-center gap-3 px-4 py-2.5 rounded-lg bg-ink-surface border border-ink-hairline hover:border-accent-gold/50 transition"
            >
              <Icon className={`w-4 h-4 ${it.color}`} />
              <span className="text-sm text-fg-primary font-semibold">{it.count}</span>
              <span className="text-xs text-fg-secondary">{t(`priority.${it.key}`)}</span>
              <span className="text-xs text-brand-light opacity-0 group-hover:opacity-100 transition">
                {t('priority.review')}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
