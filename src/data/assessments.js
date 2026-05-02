// Assessment results per talent — used for radar chart in candidate drawer
import { users } from './users.js';
import { psychometricDimensions } from './mcqs.js';

const seed = (s) => { let x = s; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
const r = seed(13);

function generateAssessments() {
  const list = [];
  users.slice(0, 80).forEach((u, idx) => {
    list.push({
      id: idx + 1,
      user_id: u.id,
      user: u,
      // scores across dimensions — 40 to 95
      scores: psychometricDimensions.map((dim) => ({
        dimension: dim,
        score: Math.floor(r() * 55 + 40),
      })),
      overall: u.overall_score,
      completed_at: new Date(Date.now() - Math.floor(r() * 120) * 86400000).toISOString(),
      duration_minutes: Math.floor(r() * 30 + 20),
      certified: u.badge === 'verified' || u.badge === 'expert',
    });
  });
  return list;
}

export const assessments = generateAssessments();
