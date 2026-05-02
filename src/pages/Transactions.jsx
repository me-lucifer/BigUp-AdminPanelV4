import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Download } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Avatar } from '../components/ui/Avatar.jsx';
import { DataTable } from '../components/ui/DataTable.jsx';
import { FilterBar, Select } from '../components/ui/FilterBar.jsx';
import { useTransactions } from '../hooks/useData.js';
import { useLocaleStore } from '../store/localeStore.js';
import { formatXOF, formatDate } from '../lib/format.js';

export function Transactions() {
  const { t } = useTranslation();
  const locale = useLocaleStore((s) => s.locale);
  const { data: tx } = useTransactions();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const [op, setOp] = useState('all');

  const filtered = useMemo(() => {
    return tx.filter((t) => {
      if (status !== 'all' && t.status !== status) return false;
      if (op !== 'all' && t.payment_method !== op) return false;
      if (q && !`${t.reference} ${t.user.name} ${t.description}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [tx, q, status, op]);

  const totals = useMemo(() => {
    return filtered.reduce(
      (acc, t) => {
        if (t.status === 'completed') acc.completed += t.amount;
        if (t.status === 'pending') acc.pending += t.amount;
        if (t.status === 'failed') acc.failed += t.amount;
        return acc;
      },
      { completed: 0, pending: 0, failed: 0 }
    );
  }, [filtered]);

  const operators = ['Orange Money', 'MTN Mobile Money', 'Wave', 'Moov Money', 'Free Money'];

  const columns = [
    { key: 'reference', label: t('tx_page.col_reference'), render: (t) => <code className="text-xs text-fg-secondary">{t.reference}</code> },
    {
      key: 'user',
      label: t('tx_page.col_user'),
      render: (t) => (
        <div className="flex items-center gap-2">
          <Avatar name={t.user.name} photoUrl={t.user.photo_url} size="sm" />
          <div>
            <div className="text-sm font-medium text-fg-primary">{t.user.name}</div>
            <div className="text-xs text-fg-secondary">{t.user.country.flag} {t.user.city}</div>
          </div>
        </div>
      ),
    },
    { key: 'description', label: t('tx_page.col_description'), render: (tx) => <span className="text-sm">{tx.description}</span> },
    { key: 'amount', label: t('tx_page.col_amount'), render: (tx) => <span className="font-semibold text-fg-primary">{formatXOF(tx.amount)}</span> },
    { key: 'method', label: t('tx_page.col_operator'), render: (tx) => <span className="text-xs text-fg-secondary">{tx.payment_method}</span> },
    { key: 'status', label: t('common.status'), render: (tx) => <Badge status={tx.status}>{t(`status.${tx.status}`)}</Badge> },
    { key: 'date', label: t('common.date'), render: (tx) => <span className="text-xs text-fg-secondary">{formatDate(tx.created_at, locale === 'en' ? 'en-GB' : 'fr-FR')}</span> },
  ];

  return (
    <div>
      <PageHeader
        title={t('nav.transactions')}
        subtitle={t('tx_page.count', { count: filtered.length })}
        action={<Button variant="secondary" icon={Download}>{t('actions.export_csv')}</Button>}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card><div className="p-5"><div className="text-xs text-fg-secondary uppercase tracking-wider">{t('tx_page.totals_completed')}</div><div className="text-2xl font-bold text-accent-green mt-1">{formatXOF(totals.completed)}</div></div></Card>
        <Card><div className="p-5"><div className="text-xs text-fg-secondary uppercase tracking-wider">{t('tx_page.totals_pending')}</div><div className="text-2xl font-bold text-accent-gold mt-1">{formatXOF(totals.pending)}</div></div></Card>
        <Card><div className="p-5"><div className="text-xs text-fg-secondary uppercase tracking-wider">{t('tx_page.totals_failed')}</div><div className="text-2xl font-bold text-accent-red mt-1">{formatXOF(totals.failed)}</div></div></Card>
      </div>

      <FilterBar onSearchChange={setQ}>
        <Select
          value={status}
          onChange={setStatus}
          options={[
            { value: 'all', label: t('common.all') },
            { value: 'completed', label: t('status.completed') },
            { value: 'pending', label: t('status.pending') },
            { value: 'failed', label: t('status.failed') },
          ]}
        />
        <Select
          value={op}
          onChange={setOp}
          options={[{ value: 'all', label: t('tx_page.operator_filter') }, ...operators.map((o) => ({ value: o, label: o }))]}
        />
      </FilterBar>
      <Card>
        <DataTable columns={columns} rows={filtered.slice(0, 40)} />
      </Card>
    </div>
  );
}
