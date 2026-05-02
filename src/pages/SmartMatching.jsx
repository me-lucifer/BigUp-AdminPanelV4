// P2 stub — configuration surface for smart matching weights + recent match history

import { Sparkles, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PageHeader } from '../components/ui/PageHeader.jsx';
import { Card, CardHeader, CardBody } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Avatar } from '../components/ui/Avatar.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { useTopTalents, useOpportunities } from '../hooks/useData.js';

export function SmartMatching() {
  const { t } = useTranslation();
  const { data: talents } = useTopTalents();
  const { data: ops } = useOpportunities();
  const published = ops.filter((o) => o.status === 'published');
  const shown = Math.min(5, talents.length);

  const weights = [
    { label: t('smart_matching_page.w_skills'), value: 45 },
    { label: t('smart_matching_page.w_psychometric'), value: 25 },
    { label: t('smart_matching_page.w_location'), value: 15 },
    { label: t('smart_matching_page.w_experience'), value: 10 },
    { label: t('smart_matching_page.w_availability'), value: 5 },
  ];

  return (
    <div>
      <PageHeader
        title={t('nav.smart_matching')}
        subtitle={t('smart_matching_page.subtitle')}
        action={<Badge status="boosted"><Sparkles className="w-3 h-3 mr-1 inline" />{t('smart_matching_page.beta')}</Badge>}
      />

      <div className="bg-accent-blue/5 border border-accent-blue/30 rounded-xl p-4 mb-6 flex items-start gap-3">
        <Info className="w-5 h-5 text-accent-blue shrink-0 mt-0.5" />
        <div className="text-sm text-fg-secondary">
          <strong className="text-fg-primary">{t('smart_matching_page.clarify_title')}</strong> {t('smart_matching_page.clarify_body')}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-1">
          <CardHeader title={t('smart_matching_page.weights_title')} subtitle={t('smart_matching_page.weights_sum')} />
          <CardBody className="space-y-4">
            {weights.map((w) => (
              <div key={w.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-fg-secondary">{w.label}</span>
                  <span className="font-semibold text-fg-primary">{w.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-ink-hairline overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-brand-light to-accent-blue" style={{ width: `${w.value}%` }} />
                </div>
              </div>
            ))}
            <Button className="w-full mt-2">{t('actions.save')}</Button>
          </CardBody>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader title={t('smart_matching_page.top_matches_title')} subtitle={t('smart_matching_page.top_matches_sub', { count: shown })} />
          <CardBody className="p-0">
            <div className="divide-y divide-ink-hairline/60">
              {talents.slice(0, 5).map((tal, i) => {
                const op = published[i] || published[0];
                return (
                  <div key={tal.id} className="px-5 py-4 flex items-center gap-4 hover:bg-ink-raised transition">
                    <Avatar name={tal.name} photoUrl={tal.photo_url} size="md" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-fg-primary truncate">{tal.name}</div>
                      <div className="text-xs text-fg-secondary truncate">→ {op?.title}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-brand-light">{tal.overall_score}%</div>
                      <div className="text-[10px] text-fg-muted uppercase">{t('smart_matching_page.match_suffix')}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
