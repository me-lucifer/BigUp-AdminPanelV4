import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { UserPlus, Flag, Ban, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Avatar } from '../components/ui/Avatar.jsx';
import { DataTable } from '../components/ui/DataTable.jsx';
import { FilterBar, Select } from '../components/ui/FilterBar.jsx';
import { useUsers, useCountries } from '../hooks/useData.js';
import { useLocaleStore } from '../store/localeStore.js';
import { formatRelative } from '../lib/format.js';

export function Users() {
  const { t } = useTranslation();
  const locale = useLocaleStore((s) => s.locale);
  const { data: users } = useUsers();
  const { data: countries } = useCountries();
  const countryName = (c) => (locale === 'en' ? c.name_en : c.name_fr);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const [country, setCountry] = useState('all');

  const filtered = useMemo(() => {
    return users.filter((u) => {
      if (status !== 'all' && u.status !== status) return false;
      if (country !== 'all' && String(u.country_id) !== country) return false;
      if (q && !`${u.name} ${u.email} ${u.title}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [users, q, status, country]);

  const columns = [
    {
      key: 'user',
      label: t('common.name'),
      render: (u) => (
        <div className="flex items-center gap-3">
          <Avatar name={u.name} photoUrl={u.photo_url} size="sm" />
          <div>
            <div className="font-semibold text-fg-primary">{u.name}</div>
            <div className="text-xs text-fg-secondary">{u.title}</div>
          </div>
        </div>
      ),
    },
    { key: 'email', label: t('common.email'), render: (u) => <span className="text-fg-secondary">{u.email}</span> },
    { key: 'country', label: t('common.country'), render: (u) => <span>{u.country.flag} {u.city}</span> },
    {
      key: 'score',
      label: t('common.score'),
      render: (u) => (
        <div className="flex items-center gap-2">
          <div className="w-16 h-1.5 rounded-full bg-ink-hairline overflow-hidden">
            <div className="h-full bg-brand-light" style={{ width: `${u.overall_score}%` }} />
          </div>
          <span className="font-semibold">{u.overall_score}%</span>
        </div>
      ),
    },
    {
      key: 'badge',
      label: t('users_page.badge'),
      render: (u) =>
        u.badge === 'none' ? (
          <span className="text-fg-muted text-xs">{t('users_page.no_badge')}</span>
        ) : (
          <Badge status={u.badge}>{t(`status.${u.badge}`)}</Badge>
        ),
    },
    { key: 'status', label: t('common.status'), render: (u) => <Badge status={u.status}>{t(`status.${u.status}`)}</Badge> },
    { key: 'last_active', label: t('users_page.last_active'), render: (u) => <span className="text-fg-secondary text-xs">{formatRelative(u.last_active_at, locale === 'en' ? 'en-GB' : 'fr-FR')}</span> },
    {
      key: 'actions',
      label: '',
      render: (u) => (
        <div className="flex gap-1 justify-end">
          <button className="p-1.5 rounded hover:bg-ink-hairline text-fg-muted hover:text-accent-gold" title="Flag">
            <Flag className="w-4 h-4" />
          </button>
          {u.status === 'suspended' ? (
            <button className="p-1.5 rounded hover:bg-ink-hairline text-fg-muted hover:text-accent-green" title={t('actions.activate')}>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          ) : (
            <button className="p-1.5 rounded hover:bg-ink-hairline text-fg-muted hover:text-accent-red" title={t('actions.suspend')}>
              <Ban className="w-4 h-4" />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('nav.users')}
        subtitle={`${filtered.length} / ${users.length}`}
        action={<Button icon={UserPlus}>{t('actions.add')}</Button>}
      />
      <FilterBar onSearchChange={setQ}>
        <Select
          value={status}
          onChange={setStatus}
          options={[
            { value: 'all', label: t('common.all') },
            { value: 'active', label: t('status.active') },
            { value: 'suspended', label: t('status.suspended') },
            { value: 'pending_review', label: t('status.pending_review') },
          ]}
        />
        <Select
          value={country}
          onChange={setCountry}
          options={[{ value: 'all', label: t('common.country') }, ...countries.map((c) => ({ value: String(c.id), label: `${c.flag} ${countryName(c)}` }))]}
        />
      </FilterBar>
      <Card>
        <DataTable columns={columns} rows={filtered.slice(0, 50)} empty={t('common.empty_title')} />
      </Card>
    </div>
  );
}
