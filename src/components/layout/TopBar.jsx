import { useState } from 'react';
import { Search, Bell, LogOut, Globe, ChevronDown, Sun, Moon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../../store/authStore.js';
import { useLocaleStore } from '../../store/localeStore.js';
import { useThemeStore } from '../../store/themeStore.js';
import { ROLE_LABELS } from '../../lib/roles.js';
import { Avatar } from '../ui/Avatar.jsx';
import i18n from '../../i18n/index.js';

export function TopBar({ title }) {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const locale = useLocaleStore((s) => s.locale);
  const toggle = useLocaleStore((s) => s.toggle);
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggle);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleLocale = () => {
    toggle();
    i18n.changeLanguage(locale === 'fr' ? 'en' : 'fr');
  };

  return (
    <header className="h-16 bg-ink-surface border-b border-ink-hairline flex items-center px-6 sticky top-0 z-20 gap-4">
      <h2 className="text-lg font-semibold text-fg-primary">{title}</h2>
      <div className="flex-1" />

      {/* Search */}
      <div className="relative hidden md:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-fg-muted" />
        <input
          type="text"
          placeholder={t('topbar.search_placeholder')}
          className="w-64 pl-9 pr-3 h-9 text-sm bg-ink-raised border border-ink-border rounded-lg text-fg-primary placeholder-fg-muted focus:ring-2 focus:ring-brand-light focus:border-brand-light outline-none"
        />
      </div>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className="relative p-2 rounded-lg text-fg-secondary hover:text-fg-primary hover:bg-ink-raised transition"
        title={theme === 'dark' ? 'Switch to Mobile theme' : 'Switch to Dark theme'}
      >
        {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>

      {/* Locale toggle */}
      <button
        onClick={toggleLocale}
        className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg text-sm text-fg-secondary hover:text-fg-primary hover:bg-ink-raised transition"
        title="Toggle language"
      >
        <Globe className="w-4 h-4" />
        {t('topbar.toggle_lang')}
      </button>

      {/* Notifications */}
      <button className="relative p-2 rounded-lg text-fg-secondary hover:text-fg-primary hover:bg-ink-raised transition">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-red rounded-full" />
      </button>

      {/* User menu */}
      <div className="relative">
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="flex items-center gap-2 pl-1.5 pr-3 h-10 rounded-lg hover:bg-ink-raised transition"
        >
          <Avatar name={user?.name} size="sm" />
          <div className="text-left leading-tight hidden sm:block">
            <div className="text-xs font-semibold text-fg-primary">{user?.name}</div>
            <div className="text-[10px] text-fg-secondary">{ROLE_LABELS[user?.role]?.[locale]}</div>
          </div>
          <ChevronDown className="w-4 h-4 text-fg-muted" />
        </button>
        {menuOpen && (
          <div className="absolute right-0 mt-2 w-52 bg-ink-surface border border-ink-hairline rounded-xl shadow-card-hover py-2 z-30">
            <button
              onClick={() => {
                logout();
                setMenuOpen(false);
              }}
              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-fg-secondary hover:text-fg-primary hover:bg-ink-raised text-left"
            >
              <LogOut className="w-4 h-4" />
              {t('topbar.logout')}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
