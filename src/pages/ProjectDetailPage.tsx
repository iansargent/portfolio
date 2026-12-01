import { Anchor, Container, Text, Title } from '@mantine/core';
import { IconArrowLeft, IconBrandGithub, IconFileTypePdf } from '@tabler/icons-react';
import { Link, useParams } from 'react-router-dom';
import PlaceholderPage from '../components/PlaceholderPage';
import SectionLabel from '../components/SectionLabel';
import projects from '../data/projects';

function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find(item => item.href === `/projects/${slug}`);

  if (!project) {
    return <PlaceholderPage title="Project not found" description="That project doesn't exist. Head back to the projects page to explore." />;
  }

  const hasResearchContent = project.abstract !== undefined && project.keyFindings !== undefined;

  return (
    <Container size="lg" className="project-detail-page">
      <section className="project-detail-hero">
        <Anchor component={Link} to="/projects" className="back-link"><IconArrowLeft size={15} /> All projects</Anchor>
        <SectionLabel>{project.associatedWith}</SectionLabel>
        <Title order={1} className="projects-title">{project.title}</Title>
        {hasResearchContent ? (
          <>
            <div className="project-resource-links" aria-label="Project resources">
              {project.paperUrl ? (
                <Anchor href={project.paperUrl} className="project-resource" target="_blank" rel="noreferrer">
                  <IconFileTypePdf size={18} /> PDF paper
                </Anchor>
              ) : (
                <span className="project-resource is-placeholder" aria-disabled="true">
                  <IconFileTypePdf size={18} /> PDF paper <span>Coming soon</span>
                </span>
              )}
              {project.githubUrl ? (
                <Anchor href={project.githubUrl} className="project-resource" target="_blank" rel="noreferrer">
                  <IconBrandGithub size={18} /> GitHub repository
                </Anchor>
              ) : (
                <span className="project-resource is-placeholder" aria-disabled="true">
                  <IconBrandGithub size={18} /> GitHub repository <span>Coming soon</span>
                </span>
              )}
            </div>
            <div className="directory-tags detail-tags" aria-label="Project technologies">
              {project.tags.map(tag => <span key={tag}>{tag}</span>)}
            </div>
          </>
        ) : (
          <div className="project-detail-content">
            <Title order={2} className="project-overview-title">Project overview</Title>
            <Text className="placeholder-description project-detail-description">{project.details}</Text>
            <div className="directory-tags detail-tags" aria-label="Project technologies">
              {project.tags.map(tag => <span key={tag}>{tag}</span>)}
            </div>
          </div>
        )}
      </section>
      {hasResearchContent && (
        <section className="project-detail-research-content">
          <div className="project-research-layout">
            <section>
              <Title order={2} className="project-overview-title">Abstract</Title>
              <Text className="placeholder-description project-detail-description">{project.abstract}</Text>
            </section>
            <section>
              <Title order={2} className="project-overview-title">Key findings</Title>
              <ul className="project-findings-list">
                {project.keyFindings?.map(finding => <li key={finding}>{finding}</li>)}
              </ul>
            </section>
          </div>
        </section>
      )}
    </Container>
  );
}

export default ProjectDetailPage;
