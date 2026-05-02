import { useTranslation } from 'react-i18next';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Avatar } from '../components/ui/Avatar.jsx';
import { DataTable } from '../components/ui/DataTable.jsx';
import { useActivityLogs } from '../hooks/useData.js';
import { formatRelative } from '../lib/format.js';
import { useLocaleStore } from '../store/localeStore.js';

export function AuditLog() {
  const { t } = useTranslation();
  const locale = useLocaleStore((s) => s.locale);
  const { data: logs } = useActivityLogs();

  const columns = [
    { key: 'time', label: t('audit_page.col_timestamp'), render: (l) => <span className="text-xs text-fg-secondary" title={l.created_at}>{formatRelative(l.created_at, locale === 'en' ? 'en-GB' : 'fr-FR')}</span> },
    {
      key: 'admin',
      label: t('audit_page.col_admin'),
      render: (l) => (
        <div className="flex items-center gap-2">
          <Avatar name={l.admin.name} size="sm" />
          <div>
            <div className="text-sm font-medium text-fg-primary">{l.admin.name}</div>
            <div className="text-[10px] text-fg-muted uppercase tracking-wider">{l.admin.role}</div>
          </div>
        </div>
      ),
    },
    { key: 'action', label: t('audit_page.col_action'), render: (l) => <Badge status="active">{l.action}</Badge> },
    { key: 'description', label: t('audit_page.col_description'), render: (l) => <span className="text-fg-secondary">{l.description}</span> },
    { key: 'ip', label: t('audit_page.col_ip'), render: (l) => <code className="text-xs text-fg-muted">{l.ip_address}</code> },
  ];

  return (
    <div>
      <PageHeader title={t('nav.audit')} subtitle={t('audit_page.count', { count: logs.length })} />
      <Card>
        <DataTable columns={columns} rows={logs.slice(0, 50)} />
      </Card>
    </div>
  );
}
