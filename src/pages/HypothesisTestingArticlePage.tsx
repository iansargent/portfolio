import { Anchor, Container } from '@mantine/core';
import { IconArrowLeft, IconDownload } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import hypothesisTestingHtml from '../content/hypothesis-testing.html?raw';

function HypothesisTestingArticlePage() {
  return (
    <main className="article-page">
      <Container size="lg">
        <Anchor component={Link} to="/writing" className="article-back-link">
          <IconArrowLeft size={15} /> All writing
        </Anchor>

        <article className="article hypothesis-testing-article">
          <header className="article-header">
            <div className="article-kicker">Statistics · History of science</div>
            <h1>The History and Evolution of Statistical Hypothesis Testing</h1>
            <p className="article-deck">
              From early probability theory to the enduring philosophical divide between
              significance testing and Neyman-Pearson decision theory.
            </p>
            <div className="article-byline">
              <span>By Ian Sargent</span>
            </div>
          </header>

          <div className="article-resource-bar">
            <Anchor href="/papers/hypothesis-testing.tex" download className="article-resource-link">
              <IconDownload size={18} /> Download original TeX
            </Anchor>
          </div>

          <div
            className="article-body hypothesis-full-article"
            dangerouslySetInnerHTML={{ __html: hypothesisTestingHtml }}
          />
        </article>
      </Container>
    </main>
  );
}

export default HypothesisTestingArticlePage;
