// Admin activity log (audit trail)
const actions = [
  { action: 'user.suspended', desc_fr: 'Utilisateur suspendu' },
  { action: 'user.verified', desc_fr: 'Utilisateur vérifié' },
  { action: 'job.approved', desc_fr: 'Offre approuvée' },
  { action: 'job.rejected', desc_fr: 'Offre rejetée' },
  { action: 'job.boosted', desc_fr: 'Offre mise en avant (Boost)' },
  { action: 'mcq.created', desc_fr: 'Nouvelle question créée' },
  { action: 'mcq.updated', desc_fr: 'Question modifiée' },
  { action: 'category.created', desc_fr: 'Catégorie créée' },
  { action: 'transaction.refunded', desc_fr: 'Transaction remboursée' },
  { action: 'content.moderated', desc_fr: 'Contenu modéré' },
  { action: 'settings.updated', desc_fr: 'Paramètres modifiés' },
  { action: 'admin.created', desc_fr: 'Nouvel administrateur ajouté' },
];

const admins = [
  { id: 1, name: 'Super Admin', role: 'super_admin' },
  { id: 2, name: 'Admin Principal', role: 'admin' },
  { id: 3, name: 'Kofi Mensah', role: 'moderator' },
  { id: 4, name: 'Aminata Diallo', role: 'admin' },
];

const seed = (s) => { let x = s; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
const r = seed(53);

function generate(n = 120) {
  const list = [];
  for (let i = 1; i <= n; i++) {
    const a = actions[Math.floor(r() * actions.length)];
    const admin = admins[Math.floor(r() * admins.length)];
    list.push({
      id: i,
      admin,
      action: a.action,
      description: a.desc_fr,
      subject_type: a.action.split('.')[0],
      subject_id: Math.floor(r() * 100 + 1),
      ip_address: `196.${Math.floor(r() * 255)}.${Math.floor(r() * 255)}.${Math.floor(r() * 255)}`,
      created_at: new Date(Date.now() - Math.floor(r() * 30 * 86400000)).toISOString(),
    });
  }
  return list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

export const activityLogs = generate(120);
export const adminUsers = admins;
