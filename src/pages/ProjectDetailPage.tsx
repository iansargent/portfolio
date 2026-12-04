import { Anchor, Container, Text, Title } from '@mantine/core';
import { IconArrowLeft, IconArrowRight, IconBrandGithub, IconExternalLink, IconFileTypePdf } from '@tabler/icons-react';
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

  const overviewContent = project.overview ?? project.abstract;
  const hasResearchContent = overviewContent !== undefined && project.keyFindings !== undefined;
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <Container size="lg" className={`project-detail-page${project.href === '/projects/vermont-data-collaborative' ? ' vdc-project-page' : ''}`}>
      <section className="project-detail-hero">
        <Anchor component={Link} to="/projects" className="back-link"><IconArrowLeft size={15} /> All projects</Anchor>
        {project.activelyDeveloping && (
          <span className="development-status" role="status">
            <span className="development-status-dot" aria-hidden="true"></span>
            Actively Developing
          </span>
        )}
        <SectionLabel>{project.associatedWith}</SectionLabel>
        <Title order={1} className="projects-title">{project.title}</Title>
        {hasResearchContent ? (
          <>
            {(project.paperUrl || project.githubUrl || project.liveUrl) && (
              <div className="project-resource-links" aria-label="Project resources">
                {project.liveUrl && (
                  <Anchor href={project.liveUrl} className="project-resource live-project-link" target="_blank" rel="noreferrer">
                    Visit live tool <IconExternalLink size={17} />
                  </Anchor>
                )}
                {project.paperUrl && (
                <Anchor href={project.paperUrl} className="project-resource" target="_blank" rel="noreferrer">
                  <IconFileTypePdf size={18} /> PDF paper
                </Anchor>
                )}
                {project.githubUrl && (
                <Anchor href={project.githubUrl} className="project-resource" target="_blank" rel="noreferrer">
                  <IconBrandGithub size={18} /> GitHub repository
                </Anchor>
                )}
                {project.newsUrl && (
                  <Anchor href={project.newsUrl} className="project-resource" target="_blank" rel="noreferrer">
                    Featured by UVM News <IconExternalLink size={17} />
                  </Anchor>
                )}
              </div>
            )}
            <div className="directory-tags detail-tags" aria-label="Project technologies">
              {project.tags.map(tag => <span key={tag}>{tag}</span>)}
            </div>
          </>
        ) : (
          <div className="project-detail-content">
            <Title order={2} className="project-overview-title">Project overview</Title>
            <Text className="placeholder-description project-detail-description">{project.details}</Text>
            {(project.liveUrl || project.githubUrl) && (
              <div className="project-resource-links vdc-project-links" aria-label="Project links">
                {project.liveUrl && (
                  <Anchor href={project.liveUrl} className="project-resource live-project-link" target="_blank" rel="noreferrer">
                    Visit live site <IconExternalLink size={17} />
                  </Anchor>
                )}
                {project.githubUrl && (
                  <Anchor href={project.githubUrl} className="project-resource" target="_blank" rel="noreferrer">
                    <IconBrandGithub size={18} /> Source code
                  </Anchor>
                )}
                {project.newsUrl && (
                  <Anchor href={project.newsUrl} className="project-resource" target="_blank" rel="noreferrer">
                    Featured by UVM News <IconExternalLink size={17} />
                  </Anchor>
                )}
              </div>
            )}
            <div className="directory-tags detail-tags" aria-label="Project technologies">
              {project.tags.map(tag => <span key={tag}>{tag}</span>)}
            </div>
          </div>
        )}
      </section>
      {project.href !== '/projects/vermont-data-collaborative'
        && project.href !== '/projects/classifying-fake-instagram-accounts' && (
        <figure className="project-content-preview">
          <img src={project.image} alt={`${project.title} project preview`} />
        </figure>
      )}
      {hasResearchContent && (
        <section className="project-detail-research-content">
          <div className="project-research-layout">
            <section>
              <Title order={2} className="project-overview-title">
                {project.overview ? 'Project overview' : 'Abstract'}
              </Title>
              {overviewContent?.map(paragraph => (
                <Text key={paragraph} className="placeholder-description project-detail-description abstract-paragraph">
                  {paragraph}
                </Text>
              ))}
            </section>
            <section>
              <Title order={2} className="project-overview-title">
                {project.overview ? 'Highlights' : 'Key findings'}
              </Title>
              <ul className="project-findings-list">
                {project.keyFindings?.map(finding => <li key={finding}>{finding}</li>)}
              </ul>
            </section>
          </div>
        </section>
      )}
      {project.sections && (
        project.href === '/projects/vermont-data-collaborative' ? (
          <article className="vdc-portfolio-article">
            <div className="vdc-screenshot-grid" aria-label="Vermont Data Collaborative project previews">
              {[
                {
                  label: 'Explore Maps',
                  title: 'Buildable areas in Burlington',
                  src: `${import.meta.env.BASE_URL}images/projects/vdc_map.png`,
                  alt: 'Vermont Data Collaborative map interface showing Burlington buildable areas and zoning information',
                },
                {
                  label: 'Analyze Data',
                  title: 'Population change by year',
                  src: `${import.meta.env.BASE_URL}images/projects/vdc_chart.png`,
                  alt: 'Vermont Data Collaborative chart comparing population change over time in Chittenden and Essex counties',
                },
              ].map(screenshot => (
                <figure className="vdc-screenshot" key={screenshot.label}>
                  <img className="vdc-screenshot-image" src={screenshot.src} alt={screenshot.alt} />
                  <figcaption className="vdc-screenshot-caption">
                    <span>{screenshot.label}</span>
                    <strong>{screenshot.title}</strong>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="vdc-overview-grid">
              <section className="vdc-summary">
                <Title order={2}>Project overview</Title>
                {project.sections[0].paragraphs?.map(paragraph => (
                  <Text key={paragraph} className="project-article-paragraph">{paragraph}</Text>
                ))}
              </section>
              <aside className="vdc-highlights">
                <section>
                  <Title order={2}>Highlights</Title>
                  <ul className="vdc-highlight-list">
                    {project.sections[0].bullets?.map(bullet => {
                      const colonIndex = bullet.indexOf(':');
                      return (
                        <li key={bullet}>
                          <strong>{bullet.slice(0, colonIndex)}</strong>
                          <span>{bullet.slice(colonIndex + 1)}</span>
                        </li>
                      );
                    })}
                  </ul>
                </section>
                <section className="vdc-built-with">
                  <Title order={2}>Built with</Title>
                  <div className="vdc-built-tags">
                    {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                </section>
              </aside>
            </div>

          </article>
        ) : (
          <article className="project-detail-article">
            {project.sections.map((section, index) => (
              <section className="project-article-block" key={section.title}>
                <Title order={2} className={index === 0 ? 'project-article-lead-title' : 'project-article-title'}>
                  {section.title}
                </Title>
                {section.paragraphs?.map(paragraph => (
                  <Text key={paragraph} className="project-article-paragraph">{paragraph}</Text>
                ))}
                {section.bullets && (
                  <ul className="project-article-list">
                    {section.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </article>
        )
      )}
      <nav className="next-project-nav" aria-label="Project navigation">
        <Anchor component={Link} to={nextProject.href} className="next-project-link">
          <span className="next-project-label">Next project</span>
          <span className="next-project-title">{nextProject.title}</span>
          <IconArrowRight size={20} aria-hidden="true" />
        </Anchor>
      </nav>
    </Container>
  );
}

export default ProjectDetailPage;
