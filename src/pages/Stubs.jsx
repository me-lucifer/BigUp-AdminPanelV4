// Consolidated simpler pages — P1 stubs with real UI structure, minimal data binding.

import { useTranslation } from 'react-i18next';
import { Card, CardHeader, CardBody } from '../components/ui/Card.jsx';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Avatar } from '../components/ui/Avatar.jsx';
import { DataTable } from '../components/ui/DataTable.jsx';
import { Download, Flag, Users, Megaphone, FileText, UserPlus } from 'lucide-react';
import { useAssessments, useTopTalents, useAdminUsers } from '../hooks/useData.js';
import { useLocaleStore } from '../store/localeStore.js';
import { formatDate, formatXOF } from '../lib/format.js';
import { RadarSkillChart } from '../components/charts/RadarSkillChart.jsx';

export function Assessments() {
  const { t } = useTranslation();
  const locale = useLocaleStore((s) => s.locale);
  const { data: list } = useAssessments();
  return (
    <div>
      <PageHeader title={t('nav.assessments')} subtitle={t('assessments_page.count', { count: list.length })} />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-1">
          <CardHeader title={t('assessments_page.radar_title')} subtitle={list[0]?.user.name} />
          <CardBody><RadarSkillChart scores={list[0]?.scores || []} height={320} /></CardBody>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader title={t('assessments_page.list_title')} />
          <CardBody className="p-0">
            <DataTable
              columns={[
                {
                  key: 'user', label: t('assessments_page.col_candidate'),
                  render: (r) => (
                    <div className="flex items-center gap-2">
                      <Avatar name={r.user.name} photoUrl={r.user.photo_url} size="sm" />
                      <span className="text-sm">{r.user.name}</span>
                    </div>
                  ),
                },
                { key: 'overall', label: t('assessments_page.col_score'), render: (r) => <span className="font-bold text-brand-light">{r.overall}%</span> },
                { key: 'duration', label: t('assessments_page.col_duration'), render: (r) => <span className="text-xs text-fg-secondary">{t('assessments_page.duration_min', { n: r.duration_minutes })}</span> },
                { key: 'certified', label: t('assessments_page.col_certified'), render: (r) => r.certified ? <Badge status="verified">{t('assessments_page.yes')}</Badge> : <span className="text-fg-muted text-xs">{t('assessments_page.no')}</span> },
                { key: 'date', label: t('common.date'), render: (r) => <span className="text-xs text-fg-secondary">{formatDate(r.completed_at, locale === 'en' ? 'en-GB' : 'fr-FR')}</span> },
              ]}
              rows={list.slice(0, 25)}
            />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

export function Moderation() {
  const { t } = useTranslation();
  const { data: talents } = useTopTalents();
  const typeKeys = ['message_flagged', 'profile_inappropriate', 'comment', 'profile_photo', 'harassment'];
  const reasonKeys = ['inappropriate_language', 'false_info', 'spam', 'explicit_content', 'harassment'];
  const items = talents.slice(0, 5).map((u, i) => ({
    id: i,
    typeKey: typeKeys[i],
    user: u,
    reasonKey: reasonKeys[i],
    date: new Date(Date.now() - i * 86400000).toISOString(),
  }));
  return (
    <div>
      <PageHeader title={t('nav.moderation')} subtitle={t('moderation_page.subtitle')} />
      <Card>
        <CardBody className="p-0">
          <div className="divide-y divide-ink-hairline/60">
            {items.map((it) => (
              <div key={it.id} className="px-5 py-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-accent-red/10 flex items-center justify-center"><Flag className="w-5 h-5 text-accent-red" /></div>
                <Avatar name={it.user.name} photoUrl={it.user.photo_url} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-fg-primary">{t(`moderation_page.item_types.${it.typeKey}`)} — {it.user.name}</div>
                  <div className="text-xs text-fg-secondary">{t('moderation_page.reason_prefix')} {t(`moderation_page.reasons.${it.reasonKey}`)}</div>
                </div>
                <Button variant="secondary" size="sm">{t('actions.examine')}</Button>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

export function Community() {
  const { t } = useTranslation();
  // Community names kept in FR (they're "user-generated content" — just as the mobile apps display them)
  const groups = [
    { id: 1, name: 'Développeurs Abidjan', members: 342, posts: 128, status: 'active' },
    { id: 2, name: 'Designers CI', members: 198, posts: 87, status: 'active' },
    { id: 3, name: 'Marketing West Africa', members: 451, posts: 203, status: 'active' },
    { id: 4, name: 'BTP Professionnels', members: 89, posts: 34, status: 'pending_review' },
    { id: 5, name: 'Finance & Audit', members: 167, posts: 92, status: 'active' },
  ];
  return (
    <div>
      <PageHeader title={t('nav.community')} subtitle={t('community_page.count', { count: groups.length })} action={<Button icon={Users}>{t('actions.new_community')}</Button>} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {groups.map((g) => (
          <Card key={g.id}>
            <CardBody>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-sm font-bold text-fg-primary">{g.name}</div>
                  <div className="text-xs text-fg-secondary">{t('community_page.members_posts', { m: g.members, p: g.posts })}</div>
                </div>
                <Badge status={g.status}>{t(`status.${g.status}`)}</Badge>
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" className="flex-1">{t('actions.moderate')}</Button>
                <Button variant="ghost" size="sm" className="flex-1">{t('actions.permissions')}</Button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function Ads() {
  const { t } = useTranslation();
  const locale = useLocaleStore((s) => s.locale);
  // Campaign titles are themselves user-generated content — but for the demo we provide bilingual variants
  const ads = [
    { id: 1, title_fr: 'Promotion certification', title_en: 'Certification promo', status: 'active', impressions: 12450, clicks: 892, budget: 500000 },
    { id: 2, title_fr: 'Webinar recrutement', title_en: 'Recruitment webinar', status: 'pending_review', impressions: 0, clicks: 0, budget: 200000 },
    { id: 3, title_fr: 'Boost emploi BTP', title_en: 'Construction job boost', status: 'expired', impressions: 8900, clicks: 410, budget: 300000 },
  ];
  const title = (a) => (locale === 'en' ? a.title_en : a.title_fr);
  return (
    <div>
      <PageHeader title={t('nav.ads')} subtitle={t('ads_page.count', { count: ads.length })} action={<Button icon={Megaphone}>{t('actions.new_campaign')}</Button>} />
      <Card>
        <DataTable
          columns={[
            { key: 'title', label: t('ads_page.col_campaign'), render: (a) => <span className="font-semibold">{title(a)}</span> },
            { key: 'status', label: t('common.status'), render: (a) => <Badge status={a.status}>{t(`status.${a.status}`)}</Badge> },
            { key: 'imp', label: t('ads_page.col_impressions'), render: (a) => <span className="text-fg-secondary">{a.impressions.toLocaleString(locale === 'en' ? 'en-GB' : 'fr-FR')}</span> },
            { key: 'clk', label: t('ads_page.col_clicks'), render: (a) => <span className="text-fg-secondary">{a.clicks.toLocaleString(locale === 'en' ? 'en-GB' : 'fr-FR')}</span> },
            { key: 'ctr', label: t('ads_page.col_ctr'), render: (a) => <span>{a.impressions ? ((a.clicks / a.impressions) * 100).toFixed(2) : 0}%</span> },
            { key: 'budget', label: t('ads_page.col_budget'), render: (a) => <span className="font-semibold">{formatXOF(a.budget)}</span> },
          ]}
          rows={ads}
        />
      </Card>
    </div>
  );
}

export function Language() {
  const { t } = useTranslation();
  const keys = [
    { key: 'dashboard.title', fr: 'Tableau de bord', en: 'Dashboard' },
    { key: 'dashboard.welcome', fr: 'Bienvenue', en: 'Welcome' },
    { key: 'auth.login', fr: 'Se connecter', en: 'Sign In' },
    { key: 'mcq.new', fr: 'Nouvelle question', en: 'New question' },
    { key: 'boost.cta', fr: 'Booster ⚡', en: 'Boost ⚡' },
  ];
  return (
    <div>
      <PageHeader title={t('nav.language')} subtitle={t('language_page.subtitle')} action={<Button variant="secondary" icon={Download}>{t('actions.export_csv')}</Button>} />
      <Card>
        <DataTable
          columns={[
            { key: 'key', label: t('language_page.col_key'), render: (k) => <code className="text-xs text-brand-light">{k.key}</code> },
            { key: 'fr', label: t('language_page.col_fr'), render: (k) => <span className="text-sm">{k.fr}</span> },
            { key: 'en', label: t('language_page.col_en'), render: (k) => <span className="text-sm">{k.en}</span> },
            { key: 'actions', label: '', render: () => <Button variant="ghost" size="xs">{t('actions.edit')}</Button> },
          ]}
          rows={keys}
        />
      </Card>
    </div>
  );
}

export function Reports() {
  const { t } = useTranslation();
  const locale = useLocaleStore((s) => s.locale);
  const reports = [
    { title_fr: 'Rapport mensuel revenus', title_en: 'Monthly revenue report', typeKey: 'financial', last: '2026-04-01', format: 'PDF' },
    { title_fr: 'Activité utilisateurs', title_en: 'User activity', typeKey: 'engagement', last: '2026-04-15', format: 'CSV' },
    { title_fr: 'Performance psychométrique', title_en: 'Psychometric performance', typeKey: 'tests', last: '2026-04-10', format: 'PDF' },
    { title_fr: 'Transactions par opérateur', title_en: 'Transactions by operator', typeKey: 'financial', last: '2026-04-20', format: 'CSV' },
  ];
  return (
    <div>
      <PageHeader title={t('nav.reports')} subtitle={t('reports_page.subtitle')} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((r, i) => (
          <Card key={i}>
            <CardBody className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-brand-light/15 text-brand-light flex items-center justify-center"><FileText className="w-6 h-6" /></div>
              <div className="flex-1">
                <div className="font-semibold text-fg-primary">{locale === 'en' ? r.title_en : r.title_fr}</div>
                <div className="text-xs text-fg-secondary">{t(`reports_page.types.${r.typeKey}`)} · {t('reports_page.last_prefix')} {formatDate(r.last, locale === 'en' ? 'en-GB' : 'fr-FR')}</div>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" icon={Download}>{t('reports_page.generate_format', { format: r.format })}</Button>
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function AdminUsers() {
  const { t } = useTranslation();
  const { data: admins } = useAdminUsers();
  return (
    <div>
      <PageHeader title={t('nav.admin_users')} subtitle={t('admin_users_page.count', { count: admins.length })} action={<Button icon={UserPlus}>{t('actions.new_admin')}</Button>} />
      <Card>
        <DataTable
          columns={[
            {
              key: 'user', label: t('common.name'),
              render: (u) => <div className="flex items-center gap-2"><Avatar name={u.name} size="sm" /><span className="text-sm font-medium">{u.name}</span></div>,
            },
            { key: 'role', label: t('common.role'), render: (u) => <Badge status={u.role === 'super_admin' ? 'expert' : 'active'}>{u.role}</Badge> },
            { key: 'actions', label: '', render: () => <Button variant="ghost" size="xs">{t('actions.edit')}</Button> },
          ]}
          rows={admins}
        />
      </Card>
    </div>
  );
}

export function Settings() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHeader title={t('nav.settings')} subtitle={t('settings_page.subtitle')} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <CardHeader title={t('settings_page.section_general')} />
          <CardBody className="space-y-4">
            <SettingRow label={t('settings_page.platform_name')} value="BigUp" />
            <SettingRow label={t('settings_page.support_email')} value="support@bigup.co" />
            <SettingRow label={t('settings_page.default_language')} value={t('settings_page.value_fr')} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title={t('settings_page.section_marketplace')} />
          <CardBody className="space-y-4">
            <SettingRow label={t('settings_page.commission_pct')} value="10" />
            <SettingRow label={t('settings_page.min_job_days')} value="14" />
            <SettingRow label={t('settings_page.auto_approve_jobs')} value={t('settings_page.value_disabled')} />
          </CardBody>
        </Card>
        <Card>
          <CardHeader title={t('settings_page.section_system')} />
          <CardBody className="space-y-4">
            <SettingRow label={t('settings_page.maintenance_mode')} value={t('settings_page.value_off')} />
            <SettingRow label={t('settings_page.version')} value="4.0.0-demo" />
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

function SettingRow({ label, value }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-ink-hairline/60 last:border-0">
      <span className="text-sm text-fg-secondary">{label}</span>
      <span className="text-sm font-medium text-fg-primary">{value}</span>
    </div>
  );
}
