// Talent users (candidates) — seeded with realistic W-African names
import { countries } from './countries.js';

const firstNames = [
  'Fatou', 'Amadou', 'Marie', 'Mohamed', 'Aïssata', 'Ibrahim', 'Awa', 'Sékou',
  'Grace', 'Emmanuel', 'Mariam', 'Ousmane', 'Binta', 'Adama', 'Fatoumata',
  'Lassina', 'Rokia', 'Cheikh', 'Aminata', 'Moussa', 'Abdoulaye', 'Khady',
  'Salimata', 'Yacouba', 'Nafissatou', 'Diarra', 'Oumar', 'Kadidia', 'Mamadou',
  'Coumba', 'Souleymane', 'Bintou', 'Ismaël', 'Hawa', 'Seydou',
];
const lastNames = [
  'Ba', 'Touré', 'Koné', 'Diallo', 'Traoré', 'Sow', 'Cissé', 'Camara',
  'Osei', 'Dembélé', 'Kouyaté', 'Fall', 'Sanogo', 'Ouédraogo', 'Bamba',
  'Ouattara', 'Savadogo', 'Gueye', 'Sylla', 'Sanou', 'Diakité', 'Bah',
  'Barry', 'Konaté', 'Keita',
];
const titles_fr = [
  'Développeur Full Stack', 'Designer UI/UX', 'Chef de chantier', 'Comptable',
  'Ingénieur DevOps', 'Chargé(e) Marketing Digital', 'Data Analyst',
  'Community Manager', 'Formateur Anglais', 'Product Manager',
];

const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
const seed = (s) => {
  let x = s;
  return () => {
    x = (x * 9301 + 49297) % 233280;
    return x / 233280;
  };
};

function generateUsers(n = 120) {
  const r = seed(42);
  const list = [];
  for (let i = 1; i <= n; i++) {
    const first = firstNames[Math.floor(r() * firstNames.length)];
    const last = lastNames[Math.floor(r() * lastNames.length)];
    const country = countries[Math.floor(r() * countries.length)];
    const created = new Date(Date.now() - Math.floor(r() * 365) * 86400000);
    const lastActive = new Date(Date.now() - Math.floor(r() * 30) * 86400000);
    list.push({
      id: i,
      name: `${first} ${last}`,
      email: `${first.toLowerCase()}.${last.toLowerCase()}${i}@bigup.test`,
      phone: `+22${Math.floor(r() * 9) + 1}${Math.floor(r() * 900000000 + 100000000)}`,
      title: titles_fr[Math.floor(r() * titles_fr.length)],
      country_id: country.id,
      country,
      city: ['Abidjan', 'Dakar', 'Bamako', 'Ouagadougou', 'Cotonou', 'Lomé', 'Accra'][Math.floor(r() * 7)],
      photo_url: `https://i.pravatar.cc/80?img=${((i - 1) % 70) + 1}`,
      badge: ['none', 'verified', 'expert', 'none', 'none'][Math.floor(r() * 5)],
      status: ['active', 'active', 'active', 'active', 'suspended', 'pending_review'][Math.floor(r() * 6)],
      profile_completion: Math.floor(r() * 60 + 40) / 100,
      tests_completed: Math.floor(r() * 12),
      applications_count: Math.floor(r() * 8),
      overall_score: Math.floor(r() * 40 + 55), // 55-95
      last_active_at: lastActive.toISOString(),
      created_at: created.toISOString(),
    });
  }
  return list;
}

export const users = generateUsers(120);

// Top 10 ranked by overall_score (for dashboard "Top Talents")
export const topTalents = [...users].sort((a, b) => b.overall_score - a.overall_score).slice(0, 10);
