import { Anchor, Container } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import SectionLabel from '../components/SectionLabel';

function WritingPage() {
  return (
    <main className="writing-page">
      <Container size="lg" className="writing-container">
        <SectionLabel>WRITING</SectionLabel>
        <header className="writing-header">
          <h1>My Notes on Statistics & Data Science.</h1>
          <p>Statistical inference, data engineering, machine learning, and everything in between.</p>
        </header>

        <div className="writing-list">
          <Anchor component={Link} to="/writing/history-of-hypothesis-testing" className="writing-card">
            <div className="writing-card-meta">
            </div>
            <h2>The History and Evolution of Statistical Hypothesis Testing</h2>
            <p>
              A (very brief) historical summary of probability, significance testing,
              ANOVA, and the competing philosophies behind modern statistical inference.
            </p>
            <span className="writing-card-link">Read article <IconArrowRight size={16} /></span>
          </Anchor>
          <Anchor component={Link} to="/writing/logistic-regression" className="writing-card">
            <div className="writing-card-meta">
            </div>
            <h2>An Introduction to Logistic Regression</h2>
            <p>
              A practical R walkthrough of binary outcome modeling, probability estimation,
              coefficient interpretation, and graduate admission predictions.
            </p>
            <span className="writing-card-link">Read article <IconArrowRight size={16} /></span>
          </Anchor>
          <article className="writing-card writing-card-placeholder">
            <div className="writing-card-meta">COMING SOON</div>
            <h2>Database Normalization: A Practical Guide</h2>
            <p>
              An upcoming article on organizing relational data, choosing keys, and applying
              normalization to reduce redundancy.
            </p>
            <span className="writing-card-link">Content coming soon</span>
          </article>
        </div>
      </Container>
    </main>
  );
}

export default WritingPage;
