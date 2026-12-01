import { Anchor, Container, Text, Title } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { Link, useParams } from 'react-router-dom';
import PlaceholderPage from '../components/PlaceholderPage';
import SectionLabel from '../components/SectionLabel';
import projects from '../data/projects';

function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find(item => item.href === `/projects/${slug}`);

  if (!project) {
    return <PlaceholderPage eyebrow="404" title="Project not found" description="That project doesn't exist. Head back to the projects page to explore." />;
  }

  return (
    <Container size="lg" className="project-detail-page">
      <section className="project-detail-hero">
        <Anchor component={Link} to="/projects" className="back-link"><IconArrowLeft size={15} /> All projects</Anchor>
        <SectionLabel>{project.associatedWith}</SectionLabel>
        <Title order={1} className="projects-title">{project.title}<span className="tomato-dot">.</span></Title>
        <div className="project-detail-content">
          <Title order={2} className="project-overview-title">Project overview</Title>
          <Text className="placeholder-description project-detail-description">{project.details}</Text>
          <div className="directory-tags detail-tags" aria-label="Project technologies">
            {project.tags.map(tag => <span key={tag}>{tag}</span>)}
          </div>
        </div>
      </section>
    </Container>
  );
}

export default ProjectDetailPage;
