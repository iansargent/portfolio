import { Anchor, Container } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import SectionLabel from '../components/SectionLabel';
import { formatWritingDate, writings } from '../data/writings';

function WritingPage() {
  const recentWritings = [...writings].sort(
    (first, second) => Date.parse(second.date) - Date.parse(first.date),
  );

  return (
    <main className="writing-page">
      <Container size="lg" className="writing-container">
        <SectionLabel>WRITING</SectionLabel>
        <header className="writing-header">
          <h1>My Notes on Statistics & Data Science.</h1>
          <p>Statistical inference, data engineering, machine learning, and everything in between.</p>
        </header>

        <div className="writing-list">
          {recentWritings.map(writing => (
            <Anchor component={Link} to={writing.path} className="writing-card" key={writing.path}>
              <div className="writing-card-meta">
                <div className="writing-card-tags">
                  {writing.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
              </div>
              <h2>{writing.title}</h2>
              <p>{writing.description}</p>
              <span className="writing-card-link">Read article <IconArrowRight size={16} /></span>
              <time className="writing-card-date" dateTime={writing.date}>
                {formatWritingDate(writing.date)}
              </time>
            </Anchor>
          ))}
        </div>
      </Container>
    </main>
  );
}

export default WritingPage;
