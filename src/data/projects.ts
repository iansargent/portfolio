export type Project = {
  title: string;
  description: string;
  details: string;
  tags: string[];
  image: string;
  associatedWith: string;
  href: string;
  abstract?: string;
  keyFindings?: string[];
  paperUrl?: string;
  githubUrl?: string;
};

const projects: Project[] = [
  {
    title: 'Vermont Data Collaborative',
    description: 'A public-facing municipal data platform bringing together Census, zoning, infrastructure, and environmental data for Vermont communities.',
    details: 'The platform brings together public data from multiple sources to give Vermont communities a shared place to explore local conditions. Its data engineering and web stack includes Python, SQL, DuckDB, FastAPI, and React.',
    tags: ['Python', 'SQL', 'DuckDB', 'FastAPI', 'Podman', 'React'],
    image: `${import.meta.env.BASE_URL}projects/vermont-data-collaborative.png`,
    associatedWith: 'Leahy Institute for Rural Partnerships',
    href: '/projects/vermont-data-collaborative',
  },
  {
    title: 'Crime Near Transit in Washington, DC',
    description: 'A spatial analysis of crime counts near Washington, DC Metrorail stations using fixed-effects negative binomial regression.',
    details: 'This statistical analysis examines crime counts in relation to proximity to Washington, DC Metrorail stations. It applies fixed-effects negative binomial regression alongside spatial analysis, with additional modeling and inference using R.',
    tags: ['R', 'GLMs', 'GIS', 'Fixed Effects', 'LASSO', 'Inference'],
    image: `${import.meta.env.BASE_URL}projects/crime-near-transit.png`,
    associatedWith: 'Statistics Capstone Project',
    href: '/projects/crime-near-transit',
    abstract: 'Abstract coming soon.',
    keyFindings: ['Finding placeholder one.', 'Finding placeholder two.', 'Finding placeholder three.'],
  },
  {
    title: 'Town Meeting Results',
    description: 'A municipal election analytics platform covering 247 Vermont towns and a decade of historical results.',
    details: 'The platform organizes a decade of municipal election results across 247 Vermont towns. Data cleaning and R-based visualization help make the historical results easier to explore.',
    tags: ['R', 'Data Cleaning', 'Visualization'],
    image: `${import.meta.env.BASE_URL}projects/town-meeting-results.png`,
    associatedWith: 'UVM Center for Community News',
    href: '/projects/town-meeting-results',
  },
  {
    title: 'Classifying Fake Instagram Accounts',
    description: 'A machine learning approach to identifying fake Instagram accounts.',
    details: 'This project applies machine learning techniques to classify Instagram accounts as real or fake. It involves data preprocessing, feature engineering, and model training using Python and scikit-learn.',
    tags: ['XGBoost', 'SVM', 'Regression', 'Neural Networks', 'K-means', 'PCA', 'Python'],
    image: `${import.meta.env.BASE_URL}projects/classifying-fake-instagram-accounts.png`,
    associatedWith: 'Independent Project',
    href: '/projects/classifying-fake-instagram-accounts',
    abstract: 'Abstract coming soon.',
    keyFindings: ['Finding placeholder one.', 'Finding placeholder two.', 'Finding placeholder three.'],
  },
  {
    title: 'Do Trump\'s Opportunity Zones Reduce Unemployment?',
    description: 'An analysis of the impact of Trump\'s Opportunity Zones on local employment rates.',
    details: 'This project examines the relationship between Trump\'s Opportunity Zones and unemployment rates in targeted areas. It uses statistical methods to analyze the data and assess the effectiveness of the policy.',
    tags: ['R', 'Difference-in-Differences', 'Policy Evaluation', 'Econometrics', 'Event Study'],
    image: `${import.meta.env.BASE_URL}projects/opportunity-zones-unemployment.png`,
    associatedWith: 'Independent Project',
    href: '/projects/opportunity-zones-unemployment',
    abstract: 'Abstract coming soon.',
    keyFindings: ['Finding placeholder one.', 'Finding placeholder two.', 'Finding placeholder three.'],
  },
];

export default projects;
