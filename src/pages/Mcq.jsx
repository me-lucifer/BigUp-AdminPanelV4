import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Upload, Edit2, Trash2, Image as ImageIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { DataTable } from '../components/ui/DataTable.jsx';
import { FilterBar, Select } from '../components/ui/FilterBar.jsx';
import { useMcqs, useTestCategories } from '../hooks/useData.js';
import { useLocaleStore } from '../store/localeStore.js';

export function Mcq() {
  const { t } = useTranslation();
  const locale = useLocaleStore((s) => s.locale);
  const { data: mcqs } = useMcqs();
  const { data: categories } = useTestCategories();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const [diff, setDiff] = useState('all');

  const catName = (c) => (locale === 'en' ? c.name_en : c.name_fr);

  const filtered = useMemo(() => {
    return mcqs.filter((m) => {
      if (cat !== 'all' && String(m.category_id) !== cat) return false;
      if (diff !== 'all' && m.difficulty !== diff) return false;
      if (q && !m.question.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [mcqs, q, cat, diff]);

  const columns = [
    {
      key: 'question',
      label: t('mcq_page.question_col'),
      render: (m) => (
        <div className="flex items-start gap-2 max-w-xl">
          {m.has_image && <ImageIcon className="w-4 h-4 text-fg-muted shrink-0 mt-0.5" />}
          <div>
            <div className="text-sm text-fg-primary">{m.question}</div>
            <div className="text-xs text-fg-secondary mt-1">{t('mcq_page.options_count', { count: m.options.length })}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      label: t('mcq_page.category_col'),
      render: (m) => (
        <div>
          <div className="text-sm text-fg-primary">{catName(m.category)}</div>
          <div className="text-[10px] text-fg-muted uppercase tracking-wider">{m.category.test_type}</div>
        </div>
      ),
    },
    {
      key: 'difficulty',
      label: t('mcq_page.difficulty_col'),
      render: (m) => <Badge status={m.difficulty === 'easy' ? 'low' : m.difficulty === 'hard' ? 'high' : 'medium'}>{t(`mcq_page.${m.difficulty}`)}</Badge>,
    },
    { key: 'attempts', label: t('mcq_page.attempts_col'), render: (m) => <span className="text-fg-secondary">{m.attempts}</span> },
    {
      key: 'avg_score',
      label: t('mcq_page.avg_score_col'),
      render: (m) => <span className={m.avg_score >= 70 ? 'text-accent-green' : m.avg_score >= 50 ? 'text-accent-gold' : 'text-accent-red'}>{m.avg_score}%</span>,
    },
    { key: 'status', label: t('common.status'), render: (m) => <Badge status={m.status}>{t(`status.${m.status}`)}</Badge> },
    {
      key: 'actions',
      label: '',
      render: () => (
        <div className="flex gap-1 justify-end">
          <button className="p-1.5 rounded hover:bg-ink-hairline text-fg-muted hover:text-brand-light"><Edit2 className="w-4 h-4" /></button>
          <button className="p-1.5 rounded hover:bg-ink-hairline text-fg-muted hover:text-accent-red"><Trash2 className="w-4 h-4" /></button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title={t('nav.mcq')}
        subtitle={t('mcq_page.questions_count', { count: filtered.length, cats: categories.length })}
        action={
          <div className="flex gap-2">
            <Button variant="secondary" icon={Upload}>{t('actions.import_csv_excel')}</Button>
            <Button icon={Plus}>{t('actions.new_question')}</Button>
          </div>
        }
      />

      {/* Category tiles */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {categories.map((c) => {
          const count = mcqs.filter((m) => m.category_id === c.id).length;
          return (
            <button
              key={c.id}
              onClick={() => setCat(String(c.id))}
              className={`p-4 rounded-xl border text-left transition ${cat === String(c.id) ? 'border-brand-light bg-brand-light/10' : 'border-ink-hairline bg-ink-surface hover:border-ink-border'}`}
            >
              <div className="text-xs text-fg-secondary">{c.test_type}</div>
              <div className="text-sm font-semibold text-fg-primary mt-1 truncate">{catName(c)}</div>
              <div className="text-lg font-bold text-brand-light mt-2">{count}</div>
            </button>
          );
        })}
      </div>

      <FilterBar onSearchChange={setQ}>
        <Select
          value={cat}
          onChange={setCat}
          options={[{ value: 'all', label: t('common.all') }, ...categories.map((c) => ({ value: String(c.id), label: catName(c) }))]}
        />
        <Select
          value={diff}
          onChange={setDiff}
          options={[
            { value: 'all', label: t('mcq_page.difficulty_filter') },
            { value: 'easy', label: t('mcq_page.easy') },
            { value: 'medium', label: t('mcq_page.medium') },
            { value: 'hard', label: t('mcq_page.hard') },
          ]}
        />
      </FilterBar>
      <Card>
        <DataTable columns={columns} rows={filtered.slice(0, 40)} empty={t('common.empty_title')} />
      </Card>
    </div>
  );
}
