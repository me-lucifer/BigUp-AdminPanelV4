import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Users, BrainCircuit, ClipboardList, Briefcase,
  CreditCard, MessageCircle, Sparkles, BarChart3, Languages, Megaphone,
  Zap, Bug, FileStack, Settings, ShieldCheck,
} from 'lucide-react';
import { cn } from '../../lib/cn.js';
import { can } from '../../lib/roles.js';
import { useAuthStore } from '../../store/authStore.js';
import { useTranslation } from 'react-i18next';

function SectionLabel({ children }) {
  return <div className="px-6 pt-5 pb-2 text-[10px] font-semibold text-white/40 tracking-widest uppercase">{children}</div>;
}

function NavItem({ to, icon: Icon, label, badge }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'mx-3 px-3 py-2.5 rounded-lg flex items-center gap-3 text-sm font-medium transition',
          isActive
            ? 'bg-brand-light text-white shadow-glow-brand/50'
            : 'text-white/70 hover:bg-white/5 hover:text-white'
        )
      }
    >
      <Icon className="w-5 h-5 shrink-0" />
      <span className="flex-1 truncate">{label}</span>
      {badge != null && badge > 0 && (
        <span className="bg-accent-gold text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
          {badge}
        </span>
      )}
    </NavLink>
  );
}

export function Sidebar() {
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const role = user?.role || 'admin';

  const has = (p) => can(role, p);

  return (
    <aside className="w-64 shrink-0 h-screen bg-brand-dark border-r border-white/5 flex flex-col sticky top-0 overflow-y-auto">
      {/* Brand */}
      <div className="px-6 py-5 flex items-center gap-3 border-b border-white/10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-light to-brand-mid flex items-center justify-center text-white font-extrabold shadow-glow-brand">
          B
        </div>
        <div>
          <div className="text-sm font-bold text-white leading-tight">BigUp</div>
          <div className="text-[10px] text-white/60 tracking-wider uppercase">{t('adminPortal')}</div>
        </div>
      </div>

      <SectionLabel>{t('nav.section_overview')}</SectionLabel>
      {has('view:dashboard') && <NavItem to="/dashboard" icon={LayoutDashboard} label={t('nav.dashboard')} />}
      {has('view:users') && <NavItem to="/users" icon={Users} label={t('nav.users')} />}
      {has('view:analytics') && <NavItem to="/analytics" icon={BarChart3} label={t('nav.analytics')} />}

      <SectionLabel>{t('nav.section_operations')}</SectionLabel>
      {has('view:mcq') && <NavItem to="/mcq" icon={BrainCircuit} label={t('nav.mcq')} />}
      {(has('view:assessments') || has('*')) && <NavItem to="/assessments" icon={ClipboardList} label={t('nav.assessments')} />}
      {has('view:opportunities') && <NavItem to="/opportunities" icon={Briefcase} label={t('nav.opportunities')} />}
      {has('view:transactions') && <NavItem to="/transactions" icon={CreditCard} label={t('nav.transactions')} />}
      {(has('view:moderation') || has('*')) && <NavItem to="/smart-matching" icon={Sparkles} label={t('nav.smart_matching')} />}

      <SectionLabel>{t('nav.section_content')}</SectionLabel>
      {has('view:moderation') && <NavItem to="/moderation" icon={MessageCircle} label={t('nav.moderation')} />}
      {has('view:community') && <NavItem to="/community" icon={Users} label={t('nav.community')} />}
      {has('view:ads') && <NavItem to="/ads" icon={Megaphone} label={t('nav.ads')} />}
      {has('view:language') && <NavItem to="/language" icon={Languages} label={t('nav.language')} />}

      <SectionLabel>{t('nav.section_system')}</SectionLabel>
      {has('view:bugs') && <NavItem to="/bugs" icon={Bug} label={t('nav.bugs')} />}
      {has('view:reports') && <NavItem to="/reports" icon={FileStack} label={t('nav.reports')} />}
      {has('view:audit') && <NavItem to="/audit" icon={ShieldCheck} label={t('nav.audit')} />}
      {has('*') && <NavItem to="/admin-users" icon={Zap} label={t('nav.admin_users')} />}
      {has('*') && <NavItem to="/settings" icon={Settings} label={t('nav.settings')} />}

      <div className="mt-auto p-4 text-[10px] text-white/40 border-t border-white/10">
        BigUp V4 · Demo Environment
      </div>
    </aside>
  );
}
