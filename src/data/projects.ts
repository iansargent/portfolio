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
    description: 'A spatial analysis of violent and property crime near Washington, DC Metrorail stations, paired with crime-aware walking routes.',
    details: 'This study examines the relationship between Metrorail infrastructure and tract-level crime in Washington, DC. It combines fixed-effects negative binomial regression with spatial analysis and a crime-weighted shortest-path algorithm.',
    tags: ['R', 'Negative Binomial', 'GIS', 'Fixed Effects', 'Network Analysis', 'Spatial Modeling'],
    image: `${import.meta.env.BASE_URL}projects/crime-near-transit.png`,
    associatedWith: 'Statistics Capstone Project',
    href: '/projects/crime-near-transit',
    abstract: 'This study investigates the spatial relationship between Washington, DC’s Metrorail infrastructure and neighborhood-level crime using census tract-level panel data from 2020 to 2024. Using public DC crime incidents, Metro station data, and Census American Community Survey (ACS) estimates, we estimate two separate fixed-effects negative binomial regression models for violent and property crime counts across 12,024 tract-months. Our results support that closer proximity to Metro stations is associated with higher rates of both violent and property crime, with above-ground stations associated with approximately 52% higher expected crime rates relative to below-ground stations. Transfer stations are associated with significantly lower violent crime rates. Line corridor and sociodemographic characteristics, including unemployment, vacancy rates, and racial composition, also emerge as meaningful predictors. To complement our regression analysis, we introduce a crime-weighted shortest-path algorithm that allows users to trade increases in travel distance for substantial reductions in crime exposure. Across tested routes, the algorithm reduced predicted crime exposure by as much as 96% with reasonable increases in walking distance. Together, these findings support the importance of rail station design and surrounding infrastructure in shaping urban crime patterns, with implications for transit planning and public safety policy in Washington, DC.',
    keyFindings: [
      'Census tracts closer to Metrorail stations exhibited higher expected rates of both violent and property crime.',
      'Tracts associated with above-ground stations experienced approximately 52% higher expected violent and property crime rates than tracts associated with below-ground stations.',
      'Transfer stations were associated with 64.8% lower expected violent crime rates compared with non-transfer stations.',
      'Unemployment, vacancy rates, and demographic composition emerged as meaningful predictors, with some relationships differing between violent and property offenses.',
      'A crime-weighted shortest-path algorithm reduced predicted crime exposure by up to 100% in tested routes, with additional walking distances ranging from approximately 6 to 525 meters.',
      'The findings demonstrate how spatial modeling and network optimization can inform transit infrastructure planning and safer pedestrian navigation.',
    ],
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
    associatedWith: 'Collaborative Project',
    href: '/projects/classifying-fake-instagram-accounts',
    abstract: 'This project evaluates supervised and unsupervised machine learning approaches for identifying fake Instagram accounts using account-level behavioral and profile characteristics. Using a dataset of 1,194 accounts, the analysis compares logistic regression, support vector machines, random forests, XGBoost, principal component analysis, K-means clustering, and neural network architectures of varying complexity. Models are evaluated using accuracy, precision, recall, specificity, F1-score, and area under the ROC curve, with particular attention to class imbalance and practical model interpretability. Results demonstrate that ensemble learning and neural network approaches can achieve strong classification performance, with a five-layer neural network and random forest emerging as particularly effective approaches. The project highlights the trade-offs between predictive performance, interpretability, and practical implementation in automated account detection.',
    keyFindings: [
      'Random Forest, XGBoost, and the five-layer neural network achieved 97% classification accuracy.',
      'The five-layer multilayer perceptron achieved 96% precision, 85% recall, and a 0.90 F1-score, with an AUC of 0.99.',
      'Random Forest achieved 91% precision, 88% recall, and a 0.90 F1-score, offering a strong balance between predictive performance and interpretability.',
      'Logistic regression and SVM achieved 95% accuracy, demonstrating that relatively simple supervised approaches can still provide strong classification performance.',
      'Exploratory analysis identified patterns involving follower counts and following counts, with fake accounts more prevalent among accounts with relatively few followers or unusually high following counts.',
      'The dataset consisted of 83.2% real accounts and 16.8% fake accounts, highlighting the importance of evaluating recall and precision alongside overall accuracy.',
      'Random Forest offered a more interpretable alternative to deeper neural networks, while the five-layer neural network delivered the strongest overall balance of classification metrics among the neural network architectures tested.',
    ],
  },
  {
    title: 'Do Trump\'s Opportunity Zones Reduce Unemployment?',
    description: 'An analysis of the impact of Trump\'s Opportunity Zones on local employment rates.',
    details: 'This project examines the relationship between Trump\'s Opportunity Zones and unemployment rates in targeted areas. It uses statistical methods to analyze the data and assess the effectiveness of the policy.',
    tags: ['R', 'Difference-in-Differences', 'Policy Evaluation', 'Econometrics', 'Event Study'],
    image: `${import.meta.env.BASE_URL}projects/opportunity-zones-unemployment.png`,
    associatedWith: 'Independent Project',
    href: '/projects/opportunity-zones-unemployment',
    abstract: 'This study examines whether Opportunity Zone (OZ) designation reduces unemployment rates in disadvantaged census tracts in California using a difference-in-differences event-study framework. Census tract data from the American Community Survey are combined with OZ designation records, and a matched sample of eligible tracts is constructed using propensity score matching to improve comparability. Results show statistically significant declines in unemployment following designation; however, significant pre-treatment trends indicate that treated tracts were already experiencing faster declines prior to the policy. This violation of the parallel trends assumption limits causal interpretation. Overall, the findings provide weak evidence that Opportunity Zones meaningfully reduce unemployment, suggesting that observed improvements may reflect pre-existing trends rather than policy effects.',
    keyFindings: [
      'Opportunity Zone-designated census tracts experienced statistically significant declines in unemployment following designation, with increasingly negative estimates over the subsequent five years.',
      'Statistically significant pre-treatment coefficients revealed that designated communities were already experiencing faster unemployment declines before the policy was implemented.',
      'Propensity score matching produced similar patterns, suggesting that observable baseline socioeconomic differences alone did not resolve the pre-existing trend differences.',
      'Five years after designation, the estimated unemployment effect reached -0.66 percentage points in the full sample and -0.86 percentage points in the matched sample.',
      'Because the parallel trends assumption was potentially violated, the observed unemployment improvements cannot confidently be attributed to Opportunity Zone designation.',
      'The findings suggest that attracting private investment may not independently improve employment outcomes for existing residents, highlighting the potential need for complementary workforce development and economic mobility policies.',
    ],
  },
];

export default projects;
