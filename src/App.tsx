import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import ArticleScrollProgress from './components/ArticleScrollProgress';
import PlaceholderPage from './components/PlaceholderPage';
import SiteHeader from './components/SiteHeader';
import AboutPage from './pages/AboutPage';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ProjectsPage from './pages/ProjectsPage';
import WritingPage from './pages/WritingPage';
import HypothesisTestingArticlePage from './pages/HypothesisTestingArticlePage';
import LogisticRegressionArticlePage from './pages/LogisticRegressionArticlePage';
import CountRegressionArticlePage from './pages/CountRegressionArticlePage';
import StopUsingStepwiseArticlePage from './pages/StopUsingStepwiseArticlePage';

function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => document.getElementById(id)?.scrollIntoView(), 80);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="site-shell">
      {location.pathname.startsWith('/writing/') && <ArticleScrollProgress />}
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/writing" element={<WritingPage />} />
          <Route path="/writing/history-of-hypothesis-testing" element={<HypothesisTestingArticlePage />} />
          <Route path="/writing/logistic-regression" element={<LogisticRegressionArticlePage />} />
          <Route path="/writing/count-regression-models" element={<CountRegressionArticlePage />} />
          <Route path="/writing/stop-using-stepwise" element={<StopUsingStepwiseArticlePage />} />
          <Route
            path="/about"
            element={<AboutPage />}
          />
          <Route
            path="*"
            element={<PlaceholderPage title="Page not found" description="That page doesn't exist yet. Head back home to explore." />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
