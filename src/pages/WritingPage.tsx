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
          <Anchor component={Link} to="/writing/count-regression-models" className="writing-card">
            <div className="writing-card-meta">
            </div>
            <h2>Count Regression Models</h2>
            <p>
              A practical guide to Poisson, negative binomial, and zero-inflated models
              for event-count outcomes in R.
            </p>
            <span className="writing-card-link">Read article <IconArrowRight size={16} /></span>
          </Anchor>
          <Anchor component={Link} to="/writing/stop-using-stepwise" className="writing-card">
            <div className="writing-card-meta">
            </div>
            <h2>Stop Using Stepwise Regression</h2>
            <p>
              A critique of stepwise regression and an introduction to better model selection strategies.
            </p>
            <span className="writing-card-link">Read article <IconArrowRight size={16} /></span>
          </Anchor>
        </div>
      </Container>
    </main>
  );
}

export default WritingPage;
