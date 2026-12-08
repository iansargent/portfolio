import { Anchor } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import { useLocation, Link } from 'react-router-dom';
import { writings } from '../data/writings';

function NextArticleNav() {
  const { pathname } = useLocation();
  const articles = [...writings].sort(
    (first, second) => Date.parse(second.date) - Date.parse(first.date),
  );
  const currentIndex = articles.findIndex(article => article.path === pathname);
  const nextArticle = articles[(currentIndex + 1) % articles.length];

  return (
    <nav className="next-article-nav" aria-label="Article navigation">
      <Anchor component={Link} to={nextArticle.path} className="next-article-link">
        <span className="next-project-label">Next article</span>
        <span className="next-project-title">{nextArticle.title}</span>
        <IconArrowRight size={20} aria-hidden="true" />
      </Anchor>
    </nav>
  );
}

export default NextArticleNav;
