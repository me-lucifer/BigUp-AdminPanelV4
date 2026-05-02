import { useNavigate, Navigate } from 'react-router-dom';
import { Shield, Gauge, Eye, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../store/authStore.js';
import { useLocaleStore } from '../store/localeStore.js';
import i18n from '../i18n/index.js';

export function Login() {
  const { t } = useTranslation();
  const login = useAuthStore((s) => s.login);
  const user = useAuthStore((s) => s.user);
  const locale = useLocaleStore((s) => s.locale);
  const toggle = useLocaleStore((s) => s.toggle);
  const nav = useNavigate();

  if (user) return <Navigate to="/dashboard" replace />;

  const pick = (role) => {
    login(role);
    nav('/dashboard');
  };

  const handleToggle = () => {
    toggle();
    i18n.changeLanguage(locale === 'fr' ? 'en' : 'fr');
  };

  const roles = [
    { key: 'super_admin', icon: Shield, color: 'from-brand-light to-brand-mid' },
    { key: 'admin', icon: Gauge, color: 'from-accent-blue to-brand-light' },
    { key: 'moderator', icon: Eye, color: 'from-accent-green to-accent-blue' },
  ];

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 bg-gradient-to-br from-ink-bg via-brand-dark to-brand-mid">
      {/* Decorative orbs */}
      <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-brand-light/20 blur-3xl" />
      <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-accent-gold/10 blur-3xl" />

      <button
        onClick={handleToggle}
        className="absolute top-6 right-6 flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-fg-secondary hover:text-fg-primary hover:bg-ink-raised transition"
      >
        <Globe className="w-4 h-4" />
        {t('topbar.toggle_lang')}
      </button>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-ink-surface/90 backdrop-blur-xl border border-ink-hairline rounded-2xl p-8 shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-light to-brand-mid flex items-center justify-center text-white text-2xl font-extrabold shadow-glow-brand">
              B
            </div>
          </div>
          <h1 className="text-2xl font-bold text-center text-fg-primary">{t('login.title')}</h1>
          <p className="text-sm text-center text-fg-secondary mt-1">{t('login.subtitle')}</p>

          <div className="mt-6 space-y-3">
            <div>
              <label className="text-xs font-semibold text-fg-secondary uppercase tracking-wider">
                {t('login.email')}
              </label>
              <input
                type="email"
                defaultValue="super@bigup.test"
                className="mt-1 w-full h-11 px-3 bg-ink-raised border border-ink-border rounded-lg text-fg-primary placeholder-fg-muted focus:ring-2 focus:ring-brand-light focus:border-brand-light outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-fg-secondary uppercase tracking-wider">
                {t('login.password')}
              </label>
              <input
                type="password"
                defaultValue="••••••••"
                className="mt-1 w-full h-11 px-3 bg-ink-raised border border-ink-border rounded-lg text-fg-primary placeholder-fg-muted focus:ring-2 focus:ring-brand-light focus:border-brand-light outline-none"
              />
            </div>
          </div>

          <div className="my-5 flex items-center gap-3">
            <div className="flex-1 h-px bg-ink-hairline" />
            <span className="text-[10px] text-fg-muted uppercase tracking-wider">{t('login.demo_hint')}</span>
            <div className="flex-1 h-px bg-ink-hairline" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {roles.map((r) => {
              const Icon = r.icon;
              return (
                <button
                  key={r.key}
                  onClick={() => pick(r.key)}
                  className={`group p-3 rounded-xl bg-gradient-to-br ${r.color} text-white text-xs font-semibold hover:opacity-90 transition shadow-card-hover`}
                >
                  <Icon className="w-5 h-5 mx-auto mb-1.5" />
                  {t(`login.${r.key}`)}
                </button>
              );
            })}
          </div>

          <p className="text-[10px] text-fg-muted text-center mt-6">BigUp V4 · Demo Environment</p>
        </div>
      </div>
    </div>
  );
}
