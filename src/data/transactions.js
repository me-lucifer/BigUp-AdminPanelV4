import { users } from './users.js';

const operators = ['Orange Money', 'MTN Mobile Money', 'Wave', 'Moov Money', 'Free Money'];
const subscriptionPlans = [
  { name_fr: 'Abonnement Mensuel', name_en: 'Monthly', amount: 5000 },
  { name_fr: 'Abonnement Annuel', name_en: 'Annual', amount: 48000 },
  { name_fr: 'Test Premium', name_en: 'Premium Test', amount: 2500 },
  { name_fr: 'Certification Boost', name_en: 'Cert. Boost', amount: 10000 },
  { name_fr: 'Boost Opportunité', name_en: 'Opportunity Boost', amount: 15000 },
];

const seed = (s) => { let x = s; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
const r = seed(31);

function generate(n = 200) {
  const list = [];
  for (let i = 1; i <= n; i++) {
    const user = users[Math.floor(r() * users.length)];
    const plan = subscriptionPlans[Math.floor(r() * subscriptionPlans.length)];
    const operator = operators[Math.floor(r() * operators.length)];
    const statusRoll = r();
    const status = statusRoll < 0.75 ? 'completed' : statusRoll < 0.9 ? 'pending' : 'failed';
    const date = new Date(Date.now() - Math.floor(r() * 90) * 86400000);
    list.push({
      id: i,
      reference: `${operator.split(' ')[0].toUpperCase().slice(0, 2)}-${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}-${String(i).padStart(5, '0')}`,
      user_id: user.id,
      user,
      description: plan.name_fr,
      plan_type: plan.name_en.toLowerCase().replace(/\s+/g, '_'),
      amount: plan.amount,
      currency: 'XOF',
      status,
      payment_method: operator,
      created_at: date.toISOString(),
    });
  }
  return list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
}

export const transactions = generate(200);
