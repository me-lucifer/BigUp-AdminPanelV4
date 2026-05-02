import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Flame, Check, X, Briefcase, MapPin, Users as UsersIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { DataTable } from '../components/ui/DataTable.jsx';
import { FilterBar, Select } from '../components/ui/FilterBar.jsx';
import { useOpportunities, useJobCategories } from '../hooks/useData.js';
import { useLocaleStore } from '../store/localeStore.js';
import { formatXOF, formatDate } from '../lib/format.js';

export function Opportunities() {
  const { t } = useTranslation();
  const locale = useLocaleStore((s) => s.locale);
  const { data: ops } = useOpportunities();
  const { data: categories } = useJobCategories();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const [cat, setCat] = useState('all');
  const [boostModal, setBoostModal] = useState(null);

  const catName = (c) => (locale === 'en' ? c.name_en : c.name_fr);

  const filtered = useMemo(() => {
    return ops.filter((o) => {
      if (status !== 'all' && o.status !== status) return false;
      if (cat !== 'all' && String(o.category.id) !== cat) return false;
      if (q && !`${o.title} ${o.company}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [ops, q, status, cat]);

  const columns = [
    {
      key: 'title',
      label: t('ops_page.col_opportunity'),
      render: (o) => (
        <div className="max-w-md">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-fg-primary">{o.title}</span>
            {o.is_boosted && <Badge status="boosted"><Flame className="w-3 h-3 mr-1 inline" />{t('status.boosted')}</Badge>}
          </div>
          <div className="text-xs text-fg-secondary mt-0.5">{o.company} · {catName(o.category)}</div>
        </div>
      ),
    },
    {
      key: 'location',
      label: t('ops_page.col_location'),
      render: (o) => (
        <div className="text-sm text-fg-secondary flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          {o.country.flag} {o.city}
        </div>
      ),
    },
    { key: 'salary', label: t('ops_page.col_salary'), render: (o) => <span className="text-sm">{formatXOF(o.salary_min)} — {formatXOF(o.salary_max)}</span> },
    {
      key: 'applicants',
      label: t('ops_page.col_applicants'),
      render: (o) => (
        <div className="flex items-center gap-1 text-sm text-fg-secondary">
          <UsersIcon className="w-3.5 h-3.5" />
          {o.applicant_count}
        </div>
      ),
    },
    { key: 'match', label: t('ops_page.col_match'), render: (o) => <span className="text-brand-light font-semibold">{o.match_score_avg}%</span> },
    { key: 'status', label: t('common.status'), render: (o) => <Badge status={o.status}>{t(`status.${o.status}`)}</Badge> },
    { key: 'expires', label: t('ops_page.col_expires'), render: (o) => <span className="text-fg-secondary text-xs">{formatDate(o.expires_at, locale === 'en' ? 'en-GB' : 'fr-FR')}</span> },
    {
      key: 'actions',
      label: '',
      render: (o) => (
        <div className="flex gap-1 justify-end">
          {o.status === 'pending_review' && (
            <>
              <button className="p-1.5 rounded hover:bg-accent-green/20 text-accent-green" title={t('actions.approve')}><Check className="w-4 h-4" /></button>
              <button className="p-1.5 rounded hover:bg-accent-red/20 text-accent-red" title={t('actions.reject')}><X className="w-4 h-4" /></button>
            </>
          )}
          {o.status === 'published' && !o.is_boosted && (
            <Button size="xs" variant="boost" onClick={() => setBoostModal(o)}><Flame className="w-3 h-3" /> {t('actions.boost')}</Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('nav.opportunities')}
        subtitle={t('ops_page.count', { count: filtered.length })}
        action={<Button icon={Briefcase}>{t('actions.new_opportunity')}</Button>}
      />
      <FilterBar onSearchChange={setQ}>
        <Select
          value={status}
          onChange={setStatus}
          options={[
            { value: 'all', label: t('common.all') },
            { value: 'published', label: t('status.published') },
            { value: 'pending_review', label: t('status.pending_review') },
            { value: 'expired', label: t('status.expired') },
            { value: 'deleted', label: t('status.deleted') },
            { value: 'draft', label: t('status.draft') },
          ]}
        />
        <Select
          value={cat}
          onChange={setCat}
          options={[{ value: 'all', label: t('ops_page.category_filter') }, ...categories.map((c) => ({ value: String(c.id), label: catName(c) }))]}
        />
      </FilterBar>
      <Card>
        <DataTable columns={columns} rows={filtered.slice(0, 40)} />
      </Card>

      {boostModal && <BoostModal op={boostModal} onClose={() => setBoostModal(null)} />}
    </div>
  );
}

function BoostModal({ op, onClose }) {
  const { t } = useTranslation();
  const [days, setDays] = useState(7);
  const costs = { 3: 10000, 7: 20000, 14: 35000, 30: 60000 };
  const cost = costs[days];
  return (
    <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-ink-surface border border-ink-hairline rounded-2xl p-6 max-w-md w-full shadow-card-hover">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-accent-gold/15 text-accent-gold flex items-center justify-center">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-fg-primary">{t('boost_modal.title')}</h2>
            <p className="text-xs text-fg-secondary">{op.title}</p>
          </div>
        </div>
        <div className="my-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-fg-secondary mb-2">{t('boost_modal.duration')}</div>
          <div className="grid grid-cols-4 gap-2">
            {[3, 7, 14, 30].map((d) => (
              <button
                key={d}
                onClick={() => setDays(d)}
                className={`p-3 rounded-lg text-sm font-semibold border ${days === d ? 'border-accent-gold bg-accent-gold/10 text-accent-gold' : 'border-ink-hairline text-fg-secondary hover:text-fg-primary'}`}
              >
                {d}{t('boost_modal.day_suffix')}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-lg bg-ink-raised p-4 flex items-center justify-between mb-4">
          <div>
            <div className="text-xs text-fg-secondary">{t('boost_modal.estimated_cost')}</div>
            <div className="text-xl font-bold text-accent-gold">{formatXOF(cost)}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-fg-secondary">{t('boost_modal.visibility')}</div>
            <div className="text-sm font-semibold text-fg-primary">+{Math.round(days * 40)}%</div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" className="flex-1" onClick={onClose}>{t('actions.cancel')}</Button>
          <Button variant="boost" className="flex-1" onClick={onClose}>
            <Flame className="w-4 h-4" /> {t('actions.confirm_boost')}
          </Button>
        </div>
      </div>
    </div>
  );
}
