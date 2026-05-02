import { useTranslation } from 'react-i18next';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Avatar } from '../components/ui/Avatar.jsx';
import { DataTable } from '../components/ui/DataTable.jsx';
import { useBugReports } from '../hooks/useData.js';
import { formatRelative } from '../lib/format.js';
import { useLocaleStore } from '../store/localeStore.js';

export function Bugs() {
  const { t } = useTranslation();
  const locale = useLocaleStore((s) => s.locale);
  const { data: bugs } = useBugReports();
  const openCount = bugs.filter((b) => b.status === 'open').length;

  const columns = [
    { key: 'id', label: '#', render: (b) => <span className="text-xs text-fg-muted">BUG-{String(b.id).padStart(4, '0')}</span> },
    { key: 'title', label: t('bugs_page.col_title'), render: (b) => <span className="text-sm text-fg-primary">{b.title}</span> },
    { key: 'severity', label: t('bugs_page.col_severity'), render: (b) => <Badge status={b.severity}>{b.severity}</Badge> },
    { key: 'area', label: t('bugs_page.col_area'), render: (b) => <span className="text-xs text-fg-secondary">{b.area}</span> },
    {
      key: 'reporter',
      label: t('bugs_page.col_reporter'),
      render: (b) => (
        <div className="flex items-center gap-2">
          <Avatar name={b.reporter.name} photoUrl={b.reporter.photo_url} size="sm" />
          <span className="text-sm">{b.reporter.name}</span>
        </div>
      ),
    },
    { key: 'status', label: t('common.status'), render: (b) => <Badge status={b.status}>{t(`status.${b.status}`)}</Badge> },
    { key: 'updated', label: t('bugs_page.col_updated'), render: (b) => <span className="text-xs text-fg-secondary">{formatRelative(b.last_update_at, locale === 'en' ? 'en-GB' : 'fr-FR')}</span> },
  ];

  return (
    <div>
      <PageHeader title={t('nav.bugs')} subtitle={t('bugs_page.count', { count: bugs.length, open: openCount })} />
      <Card>
        <DataTable columns={columns} rows={bugs} />
      </Card>
    </div>
  );
}
