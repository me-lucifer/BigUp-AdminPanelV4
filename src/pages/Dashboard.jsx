import { useTranslation } from 'react-i18next';
import { Users, Award, Briefcase, Banknote, Flame, ArrowUpRight } from 'lucide-react';
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { useAuthStore } from '../store/authStore.js';
import { useChartTheme } from '../hooks/useChartTheme.js';
import { KpiCard } from '../components/ui/KpiCard.jsx';
import { Card, CardHeader, CardBody } from '../components/ui/Card.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Avatar } from '../components/ui/Avatar.jsx';
import { PriorityStrip } from '../components/layout/PriorityStrip.jsx';
import { RadarSkillChart } from '../components/charts/RadarSkillChart.jsx';
import {
  useKpis, useTopTalents, useRevenueMonthly,
  useUsersByCountry, useJobsByCategory, useAssessments, useTransactionsByOperator,
} from '../hooks/useData.js';
import { formatNumber, formatXOF } from '../lib/format.js';

export function Dashboard() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const role = user?.role;
  const { grid, axis, tick, tooltipStyle } = useChartTheme();

  const { data: kpi } = useKpis();
  const { data: topTalents } = useTopTalents();
  const { data: revenue } = useRevenueMonthly();
  const { data: byCountry } = useUsersByCountry();
  const { data: byCategory } = useJobsByCategory();
  const { data: assessments } = useAssessments();
  const { data: byOperator } = useTransactionsByOperator();

  // Moderator: show a completely different lead view
  if (role === 'moderator') {
    return <ModeratorDashboard />;
  }

  // Caravaggio: Status Hero — revenue or users leads depending on role
  const heroCard =
    role === 'super_admin'
      ? { label: t('kpi.revenueXOF'), value: formatXOF(kpi.revenueXOF.value), delta: kpi.revenueXOF.delta, icon: Banknote, color: 'gold' }
      : { label: t('kpi.users'), value: formatNumber(kpi.users.value), delta: kpi.users.delta, icon: Users, color: 'brand' };

  return (
    <div>
      {/* Hero + 3 secondary KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
        <div className="md:col-span-2">
          <KpiCard hero {...heroCard} />
        </div>
        <KpiCard label={t('kpi.certifiedTalents')} value={formatNumber(kpi.certifiedTalents.value)} delta={kpi.certifiedTalents.delta} icon={Award} color="green" />
        <KpiCard label={t('kpi.activeOffers')} value={formatNumber(kpi.activeOffers.value)} delta={kpi.activeOffers.delta} icon={Briefcase} color="blue" />
      </div>

      <PriorityStrip />

      {/* Charts row: Revenue trend + donut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader title={t('dashboard.revenue_trend')} subtitle={`12 ${t('common.versus')} ${t('kpi.vs_last_month')}`} />
          <CardBody>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={revenue} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={grid} />
                <XAxis dataKey="month" stroke={axis} style={{ fontSize: 11 }} />
                <YAxis stroke={axis} style={{ fontSize: 11 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line type="monotone" dataKey="target" stroke={axis} strokeDasharray="5 5" strokeWidth={2} dot={false} name="Target" />
                <Line type="monotone" dataKey="revenue" stroke="#6C3CE0" strokeWidth={3} dot={{ fill: '#6C3CE0', r: 4 }} name="Revenue" />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title={t('dashboard.jobs_by_category')} />
          <CardBody>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={byCategory} dataKey="count" nameKey="category" cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={2}>
                  {byCategory.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 11, color: tick }} />
              </PieChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      {/* Selection panel — featured candidate radar + top talents list */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader
            title={t('dashboard.selection_panel_title')}
            subtitle={assessments[0]?.user.name + ' · ' + (assessments[0]?.overall + '%')}
            action={<Badge status="boosted">{t('dashboard.featured')}</Badge>}
          />
          <CardBody>
            <RadarSkillChart scores={assessments[0]?.scores || []} />
          </CardBody>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader title={t('dashboard.top_talents')} subtitle={t('dashboard.selection_panel_subtitle')} />
          <CardBody className="p-0">
            <div className="divide-y divide-ink-hairline/60">
              {topTalents.slice(0, 6).map((tal, idx) => (
                <div key={tal.id} className="flex items-center gap-3 px-5 py-3 hover:bg-ink-raised transition cursor-pointer">
                  <div className="text-xs w-6 text-fg-muted font-semibold">#{idx + 1}</div>
                  <Avatar name={tal.name} photoUrl={tal.photo_url} size="sm" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-fg-primary truncate">{tal.name}</div>
                    <div className="text-xs text-fg-secondary truncate">
                      {tal.title} · {tal.country.flag} {tal.city}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-brand-light">{tal.overall_score}%</div>
                    <div className="text-[10px] text-fg-muted uppercase tracking-wider">{t('common.score')}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Users by country + transactions by operator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <Card>
          <CardHeader title={t('dashboard.users_by_country')} />
          <CardBody>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={byCountry} layout="vertical" margin={{ left: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={grid} horizontal={false} />
                <XAxis type="number" stroke={axis} style={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="country" stroke={tick} style={{ fontSize: 11 }} width={110} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                  {byCountry.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title={t('dashboard.transactions_by_operator')} />
          <CardBody>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={byOperator}>
                <CartesianGrid strokeDasharray="3 3" stroke={grid} />
                <XAxis dataKey="operator" stroke={tick} style={{ fontSize: 10 }} />
                <YAxis stroke={axis} style={{ fontSize: 11 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 11, color: tick }} />
                <Bar dataKey="completed" stackId="a" fill="#10B981" name="Completed" />
                <Bar dataKey="pending" stackId="a" fill="#F59E0B" name="Pending" />
                <Bar dataKey="failed" stackId="a" fill="#EF4444" name="Failed" />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>

      {/* Smart Matching stub */}
      <Card>
        <CardHeader
          title={t('dashboard.smart_matching')}
          subtitle={t('dashboard.smart_matching_sub')}
          action={<Badge status="expert"><Flame className="w-3 h-3 mr-1 inline" />Preview</Badge>}
        />
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {topTalents.slice(0, 3).map((tal) => (
              <div key={tal.id} className="rounded-lg border border-ink-hairline bg-ink-raised p-4 flex items-center gap-3">
                <Avatar name={tal.name} photoUrl={tal.photo_url} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-fg-primary truncate">{tal.name}</div>
                  <div className="text-xs text-fg-secondary">Match: {tal.overall_score}%</div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-brand-light" />
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

function ModeratorDashboard() {
  const { t } = useTranslation();
  return (
    <div>
      <PriorityStrip />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card>
          <CardHeader title={t('dashboard.mod_queue_title')} subtitle={t('dashboard.mod_queue_sub')} />
          <CardBody>
            <div className="py-12 text-center">
              <div className="w-12 h-12 rounded-full bg-accent-green/10 flex items-center justify-center mx-auto">
                <svg className="w-6 h-6 text-accent-green" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="mt-3 text-sm text-fg-primary font-semibold">{t('dashboard.mod_queue_empty')}</p>
              <p className="mt-1 text-xs text-fg-secondary">{t('dashboard.mod_queue_last')}</p>
            </div>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title={t('dashboard.mcq_review_title')} subtitle={t('dashboard.mcq_review_sub')} />
          <CardBody>
            <div className="py-12 text-center text-sm text-fg-secondary">
              {t('dashboard.mcq_review_status')}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
