import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from './store/authStore.js';
import { Shell } from './components/layout/Shell.jsx';
import { Login } from './pages/Login.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { Users } from './pages/Users.jsx';
import { Mcq } from './pages/Mcq.jsx';
import { Opportunities } from './pages/Opportunities.jsx';
import { Transactions } from './pages/Transactions.jsx';
import { Analytics } from './pages/Analytics.jsx';
import { AuditLog } from './pages/AuditLog.jsx';
import { Bugs } from './pages/Bugs.jsx';
import { SmartMatching } from './pages/SmartMatching.jsx';
import { Assessments, Moderation, Community, Ads, Language, Reports, AdminUsers, Settings } from './pages/Stubs.jsx';

function RequireAuth() {
  const user = useAuthStore((s) => s.user);
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
}

export const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  {
    path: '/',
    element: <RequireAuth />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      {
        element: <Shell />,
        children: [
          { path: 'dashboard', element: <Dashboard /> },
          { path: 'users', element: <Users /> },
          { path: 'mcq', element: <Mcq /> },
          { path: 'assessments', element: <Assessments /> },
          { path: 'opportunities', element: <Opportunities /> },
          { path: 'transactions', element: <Transactions /> },
          { path: 'smart-matching', element: <SmartMatching /> },
          { path: 'moderation', element: <Moderation /> },
          { path: 'community', element: <Community /> },
          { path: 'analytics', element: <Analytics /> },
          { path: 'language', element: <Language /> },
          { path: 'ads', element: <Ads /> },
          { path: 'audit', element: <AuditLog /> },
          { path: 'bugs', element: <Bugs /> },
          { path: 'reports', element: <Reports /> },
          { path: 'admin-users', element: <AdminUsers /> },
          { path: 'settings', element: <Settings /> },
        ],
      },
    ],
  },
  { path: '*', element: <Navigate to="/dashboard" replace /> },
]);
