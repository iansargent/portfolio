export type Writing = {
  path: string;
  title: string;
  tags: string[];
  date: string;
  description: string;
};

export const writings: Writing[] = [
  {
    path: '/writing/history-of-hypothesis-testing',
    title: 'The History and Evolution of Statistical Hypothesis Testing',
    tags: ['Statistics History', 'Significance Testing', 'Hypothesis Testing'],
    date: '2026-05-01',
    description:
      'A (very brief) historical summary of probability, significance testing, ANOVA, and the competing philosophies behind modern statistical inference.',
  },
  {
    path: '/writing/logistic-regression',
    title: 'An Introduction to Logistic Regression',
    tags: ['Logistic Regression', 'GLM', 'R'],
    date: '2025-04-24',
    description:
      'A practical R walkthrough of binary outcome modeling, probability estimation, coefficient interpretation, and graduate admission predictions.',
  },
  {
    path: '/writing/count-regression-models',
    title: 'Count Regression Models',
    tags: ['GLM', 'Poisson', 'Negative Binomial', 'R'],
    date: '2026-12-01',
    description:
      'A practical guide to Poisson, negative binomial, and zero-inflated models for event-count outcomes in R.',
  },
  {
    path: '/writing/stop-using-stepwise',
    title: 'Stop Using Stepwise Regression',
    tags: ['Regression Modeling', 'Feature Selection', 'LASSO', 'Machine Learning'],
    date: '2026-12-07',
    description:
      'A critique of stepwise regression and an introduction to better model selection strategies.',
  },
];

export function getWriting(path: string): Writing {
  const writing = writings.find(article => article.path === path);
  if (!writing) {
    throw new Error(`Writing metadata not found for path: ${path}`);
  }
  return writing;
}

export function formatWritingDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date));
}
