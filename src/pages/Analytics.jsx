import { useTranslation } from 'react-i18next';
import { ResponsiveContainer, AreaChart, Area, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { Card, CardHeader, CardBody } from '../components/ui/Card.jsx';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Download } from 'lucide-react';
import { useUserGrowth, useTestCompletions, useUsersByCountry, useJobsByCategory, useTransactionsByOperator } from '../hooks/useData.js';
import { useChartTheme } from '../hooks/useChartTheme.js';

export function Analytics() {
  const { t } = useTranslation();
  const { grid, axis, tick, tooltipStyle: ts } = useChartTheme();
  const { data: growth } = useUserGrowth();
  const { data: tests } = useTestCompletions();
  const { data: byCountry } = useUsersByCountry();
  const { data: byCategory } = useJobsByCategory();
  const { data: byOperator } = useTransactionsByOperator();

  return (
    <div>
      <PageHeader
        title={t('nav.analytics')}
        subtitle={t('analytics_page.subtitle')}
        action={<Button variant="secondary" icon={Download}>{t('actions.export_pdf')}</Button>}
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <Card>
          <CardHeader title={t('analytics_page.user_growth_title')} subtitle={t('analytics_page.user_growth_sub')} />
          <CardBody>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={growth}>
                <defs>
                  <linearGradient id="tal" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6C3CE0" stopOpacity={0.4}/><stop offset="100%" stopColor="#6C3CE0" stopOpacity={0}/></linearGradient>
                  <linearGradient id="rec" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3B82F6" stopOpacity={0.4}/><stop offset="100%" stopColor="#3B82F6" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={grid} />
                <XAxis dataKey="date" stroke={axis} style={{ fontSize: 10 }} tickFormatter={(d) => d.slice(5)} />
                <YAxis stroke={axis} style={{ fontSize: 11 }} />
                <Tooltip contentStyle={ts} />
                <Legend wrapperStyle={{ fontSize: 11, color: tick }} />
                <Area type="monotone" dataKey="talents" stroke="#6C3CE0" fill="url(#tal)" name={t('analytics_page.series_talents')} />
                <Area type="monotone" dataKey="recruiters" stroke="#3B82F6" fill="url(#rec)" name={t('analytics_page.series_recruiters')} />
              </AreaChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title={t('analytics_page.tests_title')} subtitle={t('analytics_page.tests_sub')} />
          <CardBody>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={tests}>
                <CartesianGrid strokeDasharray="3 3" stroke={grid} />
                <XAxis dataKey="date" stroke={axis} style={{ fontSize: 10 }} tickFormatter={(d) => d.slice(5)} />
                <YAxis stroke={axis} style={{ fontSize: 11 }} />
                <Tooltip contentStyle={ts} />
                <Legend wrapperStyle={{ fontSize: 11, color: tick }} />
                <Line type="monotone" dataKey="completed" stroke="#10B981" strokeWidth={2} dot={false} name={t('analytics_page.series_succeeded')} />
                <Line type="monotone" dataKey="failed" stroke="#EF4444" strokeWidth={2} dot={false} name={t('analytics_page.series_failed')} />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        <Card>
          <CardHeader title={t('analytics_page.users_by_country')} />
          <CardBody>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={byCountry} dataKey="count" nameKey="country" outerRadius={90} label={{ fontSize: 10, fill: tick }}>
                  {byCountry.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={ts} />
              </PieChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title={t('analytics_page.jobs_by_category')} />
          <CardBody>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={byCategory}>
                <CartesianGrid strokeDasharray="3 3" stroke={grid} />
                <XAxis dataKey="category" stroke={tick} style={{ fontSize: 10 }} />
                <YAxis stroke={axis} style={{ fontSize: 11 }} />
                <Tooltip contentStyle={ts} />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {byCategory.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title={t('analytics_page.ops_payment')} />
          <CardBody>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={byOperator} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={grid} horizontal={false} />
                <XAxis type="number" stroke={axis} style={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="operator" stroke={tick} style={{ fontSize: 10 }} width={110} />
                <Tooltip contentStyle={ts} />
                <Bar dataKey="completed" stackId="a" fill="#10B981" />
                <Bar dataKey="pending" stackId="a" fill="#F59E0B" />
                <Bar dataKey="failed" stackId="a" fill="#EF4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
