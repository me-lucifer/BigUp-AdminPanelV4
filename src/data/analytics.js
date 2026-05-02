// Pre-computed chart data (dev can swap for real API aggregations)

const seed = (s) => { let x = s; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
const r = seed(89);

// Last 30 days: daily new users (talents + recruiters)
export const userGrowthDaily = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(Date.now() - (29 - i) * 86400000);
  return {
    date: date.toISOString().slice(0, 10),
    talents: Math.floor(r() * 30 + 15),
    recruiters: Math.floor(r() * 8 + 3),
  };
});

// Test completions last 30 days
export const testCompletionsDaily = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(Date.now() - (29 - i) * 86400000);
  return {
    date: date.toISOString().slice(0, 10),
    completed: Math.floor(r() * 60 + 40),
    failed: Math.floor(r() * 15 + 5),
  };
});

// Revenue last 12 months (XOF, in thousands)
export const revenueMonthly = [
  { month: 'Mai', revenue: 4800, target: 4500 },
  { month: 'Juin', revenue: 5200, target: 5000 },
  { month: 'Juil', revenue: 6100, target: 5500 },
  { month: 'Août', revenue: 5900, target: 6000 },
  { month: 'Sept', revenue: 7400, target: 6500 },
  { month: 'Oct', revenue: 8200, target: 7000 },
  { month: 'Nov', revenue: 9100, target: 8000 },
  { month: 'Déc', revenue: 8600, target: 8500 },
  { month: 'Jan', revenue: 10200, target: 9000 },
  { month: 'Fév', revenue: 11400, target: 10000 },
  { month: 'Mar', revenue: 12800, target: 11000 },
  { month: 'Avr', revenue: 14100, target: 12000 },
];

// Users by country (pie chart)
export const usersByCountry = [
  { country: "Côte d'Ivoire", count: 42, color: '#6C3CE0' },
  { country: 'Sénégal', count: 28, color: '#3B82F6' },
  { country: 'Mali', count: 18, color: '#F59E0B' },
  { country: 'Burkina Faso', count: 12, color: '#10B981' },
  { country: 'Togo', count: 8, color: '#EF4444' },
  { country: 'Autres', count: 12, color: '#A0AAC4' },
];

// Jobs by category (donut)
export const jobsByCategory = [
  { category: 'Tech', count: 24, color: '#6C3CE0' },
  { category: 'Design', count: 18, color: '#F59E0B' },
  { category: 'Finance', count: 12, color: '#3B82F6' },
  { category: 'Marketing', count: 10, color: '#10B981' },
  { category: 'BTP', count: 8, color: '#EF4444' },
  { category: 'Éducation', count: 8, color: '#F43F5E' },
];

// Transactions by operator (stacked)
export const transactionsByOperator = [
  { operator: 'Orange Money', completed: 48, pending: 5, failed: 3 },
  { operator: 'MTN Mobile', completed: 32, pending: 4, failed: 2 },
  { operator: 'Wave', completed: 41, pending: 3, failed: 1 },
  { operator: 'Moov Money', completed: 22, pending: 2, failed: 2 },
  { operator: 'Free Money', completed: 14, pending: 1, failed: 1 },
];

// KPI deltas (stable so they don't flicker)
export const kpiDeltas = {
  users: { value: 24500, delta: 12.5 },
  certifiedTalents: { value: 8200, delta: 8.2 },
  activeOffers: { value: 1150, delta: 24.1 },
  revenueXOF: { value: 98_350_000, delta: -3.4 }, // ~150k EUR equiv, displayed in XOF
};

// Pending moderation items
export const pendingQueue = {
  jobs: 7,
  recruiters: 3,
  conversations: 2,
  contentFlags: 5,
  bugReports: 11,
};
