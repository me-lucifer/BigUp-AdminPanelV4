import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar.jsx';
import { TopBar } from './TopBar.jsx';
import { useTranslation } from 'react-i18next';

const routeTitles = {
  '/dashboard': 'nav.dashboard',
  '/users': 'nav.users',
  '/mcq': 'nav.mcq',
  '/assessments': 'nav.assessments',
  '/opportunities': 'nav.opportunities',
  '/transactions': 'nav.transactions',
  '/moderation': 'nav.moderation',
  '/community': 'nav.community',
  '/analytics': 'nav.analytics',
  '/language': 'nav.language',
  '/ads': 'nav.ads',
  '/smart-matching': 'nav.smart_matching',
  '/audit': 'nav.audit',
  '/bugs': 'nav.bugs',
  '/settings': 'nav.settings',
  '/admin-users': 'nav.admin_users',
  '/reports': 'nav.reports',
};

export function Shell() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const matched = Object.keys(routeTitles).find((k) => pathname.startsWith(k));
  const title = matched ? t(routeTitles[matched]) : '';

  return (
    <div className="flex min-h-screen bg-ink-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar title={title} />
        <main className="flex-1 p-8 max-w-[1600px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
