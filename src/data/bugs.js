// User-reported bug reports (P2 stub)
import { users } from './users.js';

const samples_fr = [
  { title: 'Impossible de soumettre le test', severity: 'high', area: 'Tests' },
  { title: 'Notification push non reçue', severity: 'medium', area: 'Mobile' },
  { title: 'Image de profil ne se charge pas', severity: 'low', area: 'Profil' },
  { title: 'Paiement Orange Money échoue en boucle', severity: 'critical', area: 'Paiements' },
  { title: "Le bouton 'Boost' ne fonctionne pas", severity: 'medium', area: 'Marketplace' },
  { title: 'Messages non synchronisés entre web et mobile', severity: 'high', area: 'Messagerie' },
  { title: 'Langue ne change pas après le toggle FR/EN', severity: 'low', area: 'UI' },
];

const seed = (s) => { let x = s; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
const r = seed(67);

function generate(n = 28) {
  const list = [];
  for (let i = 1; i <= n; i++) {
    const s = samples_fr[Math.floor(r() * samples_fr.length)];
    const user = users[Math.floor(r() * users.length)];
    const created = new Date(Date.now() - Math.floor(r() * 45) * 86400000);
    const statusRoll = r();
    const status = statusRoll < 0.4 ? 'open' : statusRoll < 0.7 ? 'in_progress' : statusRoll < 0.9 ? 'resolved' : 'wontfix';
    list.push({
      id: i,
      title: s.title,
      severity: s.severity,
      area: s.area,
      status,
      reporter: user,
      created_at: created.toISOString(),
      last_update_at: new Date(created.getTime() + Math.floor(r() * 5) * 86400000).toISOString(),
    });
  }
  return list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

export const bugReports = generate(28);
