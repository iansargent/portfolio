import { Anchor, Container, Text, Title } from '@mantine/core';
import { IconArrowLeft, IconArrowUpRight } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import projects from '../data/projects';

function ProjectsPage() {
  return (
    <Container size="lg" className="projects-page">
      <Anchor component={Link} to="/" className="back-link" mb={20}><IconArrowLeft size={15} /> Back home</Anchor>
      <Title order={1} className="projects-title">Projects</Title>
      <Text className="placeholder-description projects-intro">
        A closer look at the systems I've built, questions I've investigated, and data problems I've worked through.
      </Text>
      <div className="projects-directory">
        {projects.map(project => (
          <Link to={project.href} className="directory-card" key={project.href}>
            <div className="directory-image-wrap">
              <img src={project.image} alt="" className="directory-image" />
              <span className="directory-arrow" aria-hidden="true"><IconArrowUpRight size={20} /></span>
            </div>
            <div className="directory-card-content">
              <Text className="directory-association">{project.associatedWith}</Text>
              <Title order={2}>{project.title}</Title>
              <Text className="directory-description">{project.description}</Text>
              <div className="directory-tags" aria-label="Project technologies">
                {project.tags.map(tag => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}

export default ProjectsPage;
