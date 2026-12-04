export type Project = {
  title: string;
  description: string;
  details: string;
  tags: string[];
  image: string;
  associatedWith: string;
  href: string;
  abstract?: string[];
  overview?: string[];
  keyFindings?: string[];
  sections?: ProjectSection[];
  activelyDeveloping?: boolean;
  paperUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  newsUrl?: string;
};

export type ProjectSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

const projects: Project[] = [
  {
    title: 'Vermont Data Collaborative',
    description: 'A public-facing municipal data platform bringing together Census, zoning, infrastructure, and environmental data for Vermont communities.',
    details: 'The platform brings together public data from multiple sources to give Vermont communities a shared place to explore local conditions. Its data engineering and web stack includes Python, SQL, DuckDB, FastAPI, and React.',
    tags: ['Python', 'pandas', 'Podman', 'DuckDB', 'DuckLake', 'SQL', 'FastAPI', 'REST APIs', 'CORS', 'React'],
    image: `${import.meta.env.BASE_URL}images/projects/vermont-data-collaborative.png`,
    associatedWith: 'Leahy Institute for Rural Partnerships',
    href: '/projects/vermont-data-collaborative',
    activelyDeveloping: true,
    liveUrl: 'https://vtdatacollab.uvm.edu/',
    newsUrl: 'https://www.uvm.edu/uvmnews/news/using-data-good',
    githubUrl: 'https://github.com/VERSO-UVM/react-vt-data',
    sections: [
      {
        title: 'A more useful way to understand Vermont',
        paragraphs: [
          'Public information is distributed across agencies, reports, databases, and spreadsheets. Sources use different formats and geographic structures, making integration difficult. Municipalities often lack the technical capacity to translate raw information into useful insights.',
          'Understanding where housing development is possible makes this gap tangible. Communities need to consider zoning restrictions, wastewater capacity, flood exposure, and other local conditions—not just how many homes are needed.',
          'The Vermont Data Collaborative brings those inputs together in one platform for discovering, exploring, and comparing community data.',
          'The platform uses Python and pandas for data acquisition and transformation, with Podman-managed environments for development and deployment. DuckDB and DuckLake provide local analytical storage, while SQL joins harmonize Census, zoning, infrastructure, and environmental datasets. FastAPI exposes REST APIs, and CORS controls allow the React frontend to communicate securely with the backend.',
        ],
        bullets: [
          'Fragmentation: Public information is distributed across agencies, reports, databases, and spreadsheets.',
          'Disconnected data: Sources use different formats and geographic structures, making integration difficult.',
          'Accessibility: Municipalities often lack the technical capacity to translate raw information into useful insights.',
        ],
      },
      {
        title: 'Built for exploration and action',
        bullets: [
          'Explore Maps lets users visualize zoning, flood risk, infrastructure, and environmental conditions.',
          'Analyze Data provides municipal profiles, indicators, and historical trends.',
          'Community Reports compares municipalities across topics using consistent measures.',
          'Use the Data makes the datasets behind the platform available for further research and decision-making.',
        ],
      },
      {
        title: 'Technical implementation',
        bullets: [
          'Data engineering collects, cleans, standardizes, and integrates Census, zoning, wastewater, flood, and other public datasets.',
          'Geographic harmonization reconciles differing boundaries, identifiers, and geographic levels.',
          'Geospatial analysis develops municipal indicators and community profiles across housing, demographics, land use, and economic topics.',
          'Application development connects the data to a frontend, backend, database architecture, APIs, interactive maps, and reporting tools.',
        ],
      },
      {
        title: 'Personal contributions',
        bullets: [
          'Developed the Vermont Data Collaborative prototype.',
          'Built data processing and integration workflows using Census and American Community Survey data.',
          'Contributed to geospatial tools, analytical features, and platform functionality across the frontend and backend.',
          'Engaged with researchers and community planners to understand user needs.',
        ],
      },
      {
        title: 'Challenges and impact',
        paragraphs: [
          'Geographic boundaries, source formats, and identifiers differed across datasets. Complex information also had to be translated into clear indicators and visualizations without losing context or accuracy.',
          'VDC makes public information easier for Vermont communities to find and use. It supports local planning, enables consistent comparisons between municipalities, and establishes a foundation for future datasets and analytical tools.',
          'The project advances UVM’s goal of connecting research and technology with the needs of Vermont communities.',
        ],
      },
    ],
  },
  {
    title: 'Crime Near Transit in Washington, DC',
    description: 'A spatial analysis of violent and property crime near Washington, DC Metrorail stations, paired with crime-aware walking routes.',
    details: 'This study examines the relationship between Metrorail infrastructure and tract-level crime in Washington, DC. It combines fixed-effects negative binomial regression with spatial analysis and a crime-weighted shortest-path algorithm.',
    tags: ['R', 'Negative Binomial', 'GIS', 'Fixed Effects', 'Network Analysis', 'Spatial Modeling'],
    image: `${import.meta.env.BASE_URL}images/projects/crime-near-transit.png`,
    associatedWith: 'Statistics Capstone Project',
    href: '/projects/crime-near-transit',
    githubUrl: 'https://github.com/iansargent/metro-crime-modeling',
    paperUrl: `${import.meta.env.BASE_URL}papers/crime-near-transit.pdf`,
    abstract: [
      'This study investigates the spatial relationship between Washington, DC’s Metrorail infrastructure and neighborhood-level crime using census tract-level panel data from 2020 to 2024. Using public DC crime incidents, Metro station data, and Census American Community Survey (ACS) estimates, we estimate two separate fixed-effects negative binomial regression models for violent and property crime counts across 12,024 tract-months.',
      'Our results support that closer proximity to Metro stations is associated with higher rates of both violent and property crime, with above-ground stations associated with approximately 52% higher expected crime rates relative to below-ground stations. Transfer stations are associated with significantly lower violent crime rates. Line corridor and sociodemographic characteristics, including unemployment, vacancy rates, and racial composition, also emerge as meaningful predictors.',
      'To complement our regression analysis, we introduce a crime-weighted shortest-path algorithm that allows users to trade increases in travel distance for substantial reductions in crime exposure. Across tested routes, the algorithm reduced predicted crime exposure by as much as 96% with reasonable increases in walking distance. Together, these findings support the importance of rail station design and surrounding infrastructure in shaping urban crime patterns, with implications for transit planning and public safety policy in Washington, DC.',
    ],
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
    description: 'A decade of Vermont Town Meeting Day turnout data, prepared for longitudinal analysis and interactive town-level exploration.',
    details: 'Historical voting records from inconsistent PDF tables were cleaned and standardized with R and dplyr to support analysis and a public-facing visualization.',
    tags: ['R', 'dplyr', 'PDF Extraction', 'Data Cleaning', 'Data Visualization', 'Civic Data'],
    image: `${import.meta.env.BASE_URL}images/projects/town-meeting-results.png`,
    associatedWith: 'UVM Center for Community News & VERSO',
    href: '/projects/town-meeting-results',
    liveUrl: 'https://uvm-ccn.github.io/vt-town-meeting-2026/',
    overview: [
      'Town Meeting Day is a distinctive feature of Vermont’s civic and political landscape, giving residents an opportunity to participate directly in local democratic decision-making. Understanding how participation has changed over time offers insight into local civic engagement, but requires consistent, reliable historical data.',
      'In collaboration with the Center for Community News and the University of Vermont’s VERSO program, I contributed to a project examining a decade of Vermont Town Meeting Day turnout. Historical voting records were distributed across numerous PDF tables, with inconsistent formatting, incomplete records, and little standardization between years and municipalities. Before meaningful analysis could take place, the information needed to be extracted, cleaned, and transformed into a cohesive dataset.',
      'My primary contribution focused on backend data preparation. Using R and the dplyr ecosystem, I cleaned, standardized, and reshaped historical records into an analysis-ready format. This established a consistent foundation for comparing turnout across municipalities and years, making broader patterns easier to identify.',
      'The resulting dataset supported a public-facing interactive visualization that lets users explore turnout trends at the individual-town level. By transforming fragmented records into an accessible data resource, the project demonstrates how data wrangling and open-data tools can support community-focused research, local journalism, and public understanding of democratic participation.',
    ],
    keyFindings: [
      'PDF data extraction consolidated fragmented, inconsistently formatted voting records from multiple sources.',
      'R and dplyr workflows cleaned, transformed, and standardized records across years and municipalities.',
      'Historical turnout data was reshaped into a consistent, analysis-ready format for longitudinal comparisons across Vermont towns.',
      'The work supported a public-facing tool for exploring historical turnout patterns at the town level.',
      'Analysis identified declining in-person floor-vote turnout and higher participation rates among smaller towns.',
    ],
  },
  {
    title: 'Classifying Fake Instagram Accounts',
    description: 'A machine learning approach to identifying fake Instagram accounts.',
    details: 'This project applies machine learning techniques to classify Instagram accounts as real or fake. It involves data preprocessing, feature engineering, and model training using Python and scikit-learn.',
    tags: ['XGBoost', 'SVM', 'Regression', 'Neural Networks', 'K-means', 'PCA', 'Python'],
    image: `${import.meta.env.BASE_URL}images/projects/classifying-fake-instagram-accounts.png`,
    associatedWith: 'Collaborative Project',
    href: '/projects/classifying-fake-instagram-accounts',
    githubUrl: 'https://github.com/iansargent/ml-classify-insta-accounts',
    abstract: [
      'This project evaluates supervised and unsupervised machine learning approaches for identifying fake Instagram accounts using account-level behavioral and profile characteristics. Using a dataset of 1,194 accounts, the analysis compares logistic regression, support vector machines, random forests, XGBoost, principal component analysis, K-means clustering, and neural network architectures of varying complexity.',
      'Models are evaluated using accuracy, precision, recall, specificity, F1-score, and area under the ROC curve, with particular attention to class imbalance and practical model interpretability. Results demonstrate that ensemble learning and neural network approaches can achieve strong classification performance, with a five-layer neural network and random forest emerging as particularly effective approaches. The project highlights the trade-offs between predictive performance, interpretability, and practical implementation in automated account detection.',
    ],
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
    image: `${import.meta.env.BASE_URL}images/projects/opportunity-zones-unemployment.png`,
    associatedWith: 'Independent Project',
    href: '/projects/opportunity-zones-unemployment',
    paperUrl: `${import.meta.env.BASE_URL}papers/opportunity-zones-unemployment.pdf`,
    abstract: [
      'This study examines whether Opportunity Zone (OZ) designation reduces unemployment rates in disadvantaged census tracts in California using a difference-in-differences event-study framework. Census tract data from the American Community Survey are combined with OZ designation records, and a matched sample of eligible tracts is constructed using propensity score matching to improve comparability.',
      'Results show statistically significant declines in unemployment following designation; however, significant pre-treatment trends indicate that treated tracts were already experiencing faster declines prior to the policy. This violation of the parallel trends assumption limits causal interpretation.',
      'Overall, the findings provide weak evidence that Opportunity Zones meaningfully reduce unemployment, suggesting that observed improvements may reflect pre-existing trends rather than policy effects.',
    ],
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
