// MCQ (Multiple Choice Questions) — the admin "Test" entities from the old platform
// Structure: Category -> Questions. Each category is tagged Trial or Final.

export const testCategories = [
  { id: 1, name_fr: 'Raisonnement logique', name_en: 'Logical Reasoning', test_type: 'Trial Test', status: 'active', icon: 'brain' },
  { id: 2, name_fr: 'Intelligence émotionnelle', name_en: 'Emotional Intelligence', test_type: 'Final Test', status: 'active', icon: 'heart' },
  { id: 3, name_fr: 'Résolution de problèmes', name_en: 'Problem Solving', test_type: 'Final Test', status: 'active', icon: 'puzzle' },
  { id: 4, name_fr: 'Leadership', name_en: 'Leadership', test_type: 'Final Test', status: 'active', icon: 'users' },
  { id: 5, name_fr: 'Adaptabilité', name_en: 'Adaptability', test_type: 'Trial Test', status: 'active', icon: 'git-branch' },
  { id: 6, name_fr: 'Communication', name_en: 'Communication', test_type: 'Final Test', status: 'inactive', icon: 'message-circle' },
];

// Psychometric dimensions used for radar charts in candidate profile drawers
export const psychometricDimensions = [
  'Raisonnement logique',
  'Intelligence émotionnelle',
  'Résolution de problèmes',
  'Leadership',
  'Adaptabilité',
  'Communication',
];

const questions_fr = [
  { q: "Un train parcourt 120 km en 1h30. Quelle est sa vitesse moyenne ?", opts: ['60 km/h', '80 km/h', '90 km/h', '100 km/h'], correct: 1 },
  { q: "Complétez la suite : 2, 6, 12, 20, 30, __", opts: ['38', '40', '42', '44'], correct: 2 },
  { q: "Si tous les A sont B, et tous les B sont C, alors :", opts: ['Tous les C sont A', 'Tous les A sont C', 'Aucun A n\'est C', 'Certains A ne sont pas C'], correct: 1 },
  { q: "Un collègue est visiblement contrarié. Votre réaction :", opts: ['Je l\'ignore, c\'est personnel', 'Je lui demande s\'il va bien', 'Je parle à son manager', 'J\'attends qu\'il en parle'], correct: 1 },
  { q: "Dans un conflit d\'équipe, vous :", opts: ['Tranchez rapidement', 'Écoutez chaque partie', 'Laissez le groupe décider', 'Demandez un arbitre'], correct: 1 },
  { q: "Face à un problème imprévu, votre première étape :", opts: ['Chercher un responsable', 'Analyser la cause', 'Proposer 3 solutions', 'Tester la plus rapide'], correct: 1 },
  { q: "Un leader efficace doit surtout :", opts: ['Décider vite', 'Inspirer l\'équipe', 'Contrôler chaque tâche', 'Plaire à tout le monde'], correct: 1 },
  { q: "Votre poste change soudainement. Vous :", opts: ['Refusez le changement', 'Demandez à partir', 'Adaptez vos objectifs', 'Attendez les instructions'], correct: 2 },
  { q: "La meilleure communication est :", opts: ['Directe et brève', 'Longue et détaillée', 'Adaptée à l\'audience', 'Toujours par écrit'], correct: 2 },
  { q: "Pour innover, il faut surtout :", opts: ['Suivre les tendances', 'Accepter l\'échec', 'Imiter les concurrents', 'Attendre les directives'], correct: 1 },
];

const seed = (s) => {
  let x = s;
  return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
};
const r = seed(7);

function generateMcqs() {
  const list = [];
  let id = 1;
  testCategories.forEach((cat) => {
    const count = 8 + Math.floor(r() * 6); // 8-13 questions per category
    for (let i = 0; i < count; i++) {
      const tmpl = questions_fr[Math.floor(r() * questions_fr.length)];
      list.push({
        id: id++,
        question: tmpl.q,
        options: tmpl.opts,
        correct_index: tmpl.correct,
        category_id: cat.id,
        category: cat,
        difficulty: ['easy', 'medium', 'hard'][Math.floor(r() * 3)],
        status: Math.random() > 0.1 ? 'active' : 'inactive',
        has_image: Math.random() > 0.7,
        attempts: Math.floor(r() * 500),
        avg_score: Math.floor(r() * 40 + 50),
        created_at: new Date(Date.now() - Math.floor(r() * 300) * 86400000).toISOString(),
      });
    }
  });
  return list;
}

export const mcqs = generateMcqs();
