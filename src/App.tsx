import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import PlaceholderPage from './components/PlaceholderPage';
import SiteHeader from './components/SiteHeader';
import AboutPage from './pages/AboutPage';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ProjectsPage from './pages/ProjectsPage';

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
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route
            path="/writing"
            element={<PlaceholderPage title="Writing" description="Technical notes on data engineering, statistical methods, visualization, and the process of building useful tools." />}
          />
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
