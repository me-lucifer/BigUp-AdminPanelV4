// Marketplace job opportunities — with status (published/expired/deleted) and boost flag
import { countries } from './countries.js';

const categories = [
  { id: 1, name_fr: 'Tech', name_en: 'Tech' },
  { id: 2, name_fr: 'Design', name_en: 'Design' },
  { id: 3, name_fr: 'Finance', name_en: 'Finance' },
  { id: 4, name_fr: 'Marketing', name_en: 'Marketing' },
  { id: 5, name_fr: 'BTP', name_en: 'Construction' },
  { id: 6, name_fr: 'Éducation', name_en: 'Education' },
];

export const jobCategories = categories;

const titles_fr = [
  'Développeur Full Stack Senior — Abidjan',
  'Designer UI/UX Lead',
  'Chef de Chantier BTP',
  'Responsable Marketing Digital',
  'Comptable Senior — Cabinet',
  'Product Manager B2B',
  'Data Analyst Junior',
  'Ingénieur DevOps AWS',
  'Community Manager Senior',
  'Formateur(trice) Anglais des Affaires',
  'Chargé(e) de Recrutement',
  'Consultant(e) SAP Finance',
];

const companies = [
  'Cabinet RH Connect', 'TechCorp CI', 'FinanceHub Afrique', 'InnovateCI',
  'DesignHub Dakar', 'BâtiMax BTP', 'MarketWave Abidjan', 'EduPro Bamako',
  'AgriSolutions SARL', 'DigitalForge West Africa',
];

const seed = (s) => { let x = s; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
const r = seed(21);

function generate(n = 80) {
  const list = [];
  for (let i = 1; i <= n; i++) {
    const country = countries[Math.floor(r() * countries.length)];
    const posted = new Date(Date.now() - Math.floor(r() * 180) * 86400000);
    const expires = new Date(posted.getTime() + (30 + Math.floor(r() * 60)) * 86400000);
    const now = Date.now();
    const statusRoll = r();
    let status;
    if (statusRoll < 0.05) status = 'deleted';
    else if (expires.getTime() < now) status = 'expired';
    else if (statusRoll < 0.15) status = 'pending_review';
    else if (statusRoll < 0.2) status = 'draft';
    else status = 'published';

    const salaryMin = Math.floor(r() * 15 + 5) * 100000;
    list.push({
      id: i,
      title: titles_fr[Math.floor(r() * titles_fr.length)],
      company: companies[Math.floor(r() * companies.length)],
      category: categories[Math.floor(r() * categories.length)],
      country_id: country.id,
      country,
      city: ['Abidjan', 'Dakar', 'Bamako', 'Ouagadougou', 'Cotonou'][Math.floor(r() * 5)],
      contract_type: ['full_time', 'part_time', 'freelance', 'contract', 'internship'][Math.floor(r() * 5)],
      salary_min: salaryMin,
      salary_max: salaryMin + Math.floor(r() * 10 + 3) * 100000,
      salary_currency: 'XOF',
      status,
      is_boosted: status === 'published' && r() < 0.2,
      boost_expires_at: null,
      applicant_count: Math.floor(r() * 45),
      match_score_avg: Math.floor(r() * 30 + 60),
      posted_at: posted.toISOString(),
      expires_at: expires.toISOString(),
    });
  }
  // Fill boost_expires_at for boosted ones
  list.forEach((o) => {
    if (o.is_boosted) {
      o.boost_expires_at = new Date(Date.now() + (1 + Math.floor(r() * 14)) * 86400000).toISOString();
    }
  });
  return list;
}

export const opportunities = generate(80);
