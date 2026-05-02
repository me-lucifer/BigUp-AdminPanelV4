// Role-based visibility matrix.
// Consumed by Sidebar, Dashboard widget composition, and route guards.

export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  MODERATOR: 'moderator',
};

export const ROLE_LABELS = {
  super_admin: { fr: 'Super Administrateur', en: 'Super Admin' },
  admin: { fr: 'Administrateur', en: 'Admin' },
  moderator: { fr: 'Modérateur', en: 'Moderator' },
};

// What each role can see in the sidebar + perform
const PERMS = {
  super_admin: ['*'],
  admin: [
    'view:dashboard', 'view:users', 'edit:users',
    'view:mcq', 'edit:mcq', 'view:assessments', 'edit:assessments',
    'view:participants',
    'view:opportunities', 'edit:opportunities', 'moderate:opportunities',
    'view:transactions', 'export:transactions',
    'view:moderation', 'moderate:content',
    'view:community', 'moderate:community',
    'view:ads', 'edit:ads',
    'view:analytics',
    'view:reports', 'export:reports',
    'view:language', 'edit:language',
    'view:audit',
    'view:bugs', 'resolve:bugs',
  ],
  moderator: [
    'view:dashboard',
    'view:users', 'flag:users',
    'view:mcq', 'edit:mcq',
    'view:opportunities', 'moderate:opportunities',
    'view:moderation', 'moderate:content',
    'view:community', 'moderate:community',
    'view:bugs',
  ],
};

export function can(role, perm) {
  const p = PERMS[role] || [];
  if (p.includes('*')) return true;
  return p.includes(perm);
}
