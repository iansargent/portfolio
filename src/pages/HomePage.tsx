import { Anchor, Button, Container, Divider, Group, Text, Title } from '@mantine/core';
import {
  IconArrowDown,
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconDownload,
  IconMail,
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import ResumeItem from '../components/ResumeItem';
import SectionLabel from '../components/SectionLabel';
import projects from '../data/projects';

function HomePage() {
  const scrollToResume = () => {
    document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section className="hero">
        <Container size="lg" className="hero-grid">
          <div className="hero-copy">
            <Title order={1} className="hero-title">
              Hello, I'm <em>Ian.</em>
            </Title>
            <Text className="hero-subtitle">
              An aspiring data professional skilled in statistical analysis, data engineering, and software development.
              I work with data to inform decisions and uncover stories.
            </Text>
            <Group gap="sm" mt={30} className="hero-actions">
              <Button component={Link} to="/projects" className="primary-button" rightSection={<IconArrowUpRight size={17} />}>
                Projects
              </Button>
              <Button variant="subtle" color="navy" onClick={scrollToResume} rightSection={<IconArrowDown size={16} />}>
                Resume
              </Button>
            </Group>
            <Group gap={20} mt={34} className="social-links">
              <Anchor href="https://github.com/iansargent" target="_blank" rel="noreferrer"><IconBrandGithub size={17} /> GitHub</Anchor>
              <Anchor href="https://www.linkedin.com/in/ian-sargent" target="_blank" rel="noreferrer"><IconBrandLinkedin size={17} /> LinkedIn</Anchor>
              <Anchor href="mailto:iansarge05@gmail.com"><IconMail size={17} /> Email</Anchor>
            </Group>
          </div>

          <div className="portrait-wrap">
            <div className="portrait-frame">
              <img src={`${import.meta.env.BASE_URL}images/profile/Ian_Sargent.jpg`} alt="Portrait of Ian Sargent" className="portrait" />
            </div>
          </div>
        </Container>
        <button className="scroll-cue" onClick={scrollToResume} aria-label="Scroll to resume">
        </button>
      </section>

      <section className="work-section" id="work">
        <Container size="lg">
          <div className="section-heading">
            <Title order={2}>Featured Projects</Title>
            <Anchor component={Link} to="/projects" className="text-link">All projects <IconArrowUpRight size={16} /></Anchor>
          </div>
          <div className="project-grid">
            <ProjectCard title="Vermont Data Collaborative" type="OPEN DATA PLATFORM" description={projects[0].description} tags={projects[0].tags.join(' · ')} to={projects[0].href} />
            <ProjectCard title="Crime Near Transit" type="STATISTICAL MODELING" description={projects[1].description} tags={projects[1].tags.join(' · ')} to={projects[1].href} />
            <ProjectCard title="Town Meeting Results" type="DATA WRANGLING" description={projects[2].description} tags={projects[2].tags.join(' · ')} to={projects[2].href} />
          </div>
        </Container>
      </section>

      <section className="resume-section" id="resume">
        <Container size="lg">
          <div className="section-heading resume-heading">
            <Title order={2}>Experience & Education.</Title>
            <Button component="a" href="public/Ian-Sargent-Resume.pdf" target="_blank" rel="noreferrer" variant="outline" color="navy" leftSection={<IconDownload size={16} />}>
              Download Resume
            </Button>
          </div>
          <div className="resume-layout">
            <div className="resume-main">
              <ResumeItem date="OCT 2026 — PRESENT" role="Data Engineer Intern" organization="Corbin Advisors" organizationHref="https://www.corbinadvisors.com/" details="Maintain Snowflake data pipelines, support investor sentiment research, and build data workflows for internal research tools." />
              <ResumeItem date="JAN 2025 — DEC 2026" role="Data Scientist" organization="Leahy Institute for Rural Partnerships" organizationHref="https://www.uvm.edu/ruralpartnerships" details="Built a full-stack municipal data platform, engineered multi-source ETL pipelines, and developed statistical indicators for Vermont communities." />
              <ResumeItem date="SEP 2025 — MAY 2026" role="Assistant Statistician" organization="Todd Lab · University of Vermont" organizationHref="https://www.uvm.edu/cas/psychology/profile/travis-p-todd" details="Conducted frequentist and Bayesian analyses of behavioral neuroscience datasets." />
              <ResumeItem date="JUN 2024 — AUG 2024" role="Data Analytics Intern" organization="GreatBlue Research" organizationHref="https://greatblueresearch.com/" details="Designed and analyzed client surveys, built reporting dashboards, and automated workflows to reduce processing time by 90%." />
            </div>
            <aside className="education-card">
              <SectionLabel>EDUCATION</SectionLabel>
              <Title order={3}>
                <Anchor href="https://www.uvm.edu/ruralpartnerships" target="_blank" rel="noreferrer" className="education-link">
                  University of Vermont
                </Anchor>
              </Title>
              <Text fw={600} c="navy">B.S. Statistics</Text>
              <Text className="muted-copy">Burlington, Vermont</Text>
              <Divider my="lg" color="#dedbd4" />
              <div className="education-stat"><strong>3.96</strong><span>GPA</span></div>
              <Text size="sm" className="education-award">Outstanding Statistics Undergraduate Award, 2025/2026</Text>
              <Divider my="lg" color="#dedbd4" />
              <SectionLabel>TOOLS I USE</SectionLabel>
              <div className="tool-cloud">
                {['Python', 'SQL', 'R', 'Snowflake', 'DuckDB', 'FastAPI', 'React', 'TypeScript', 'Podman', 'Power BI', 'Git', 'GitHub'].map(tool => <span key={tool}>{tool}</span>)}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="contact-band">
        <Container size="lg" className="contact-inner">
          <div>
            <SectionLabel>INTERESTED IN TALKING?</SectionLabel>
            <Title order={2}>Let's talk.</Title>
            <Text>I'm always happy to connect about data, research, and interesting technical work.</Text>
          </div>
          <Button component="a" href="mailto:iansarge05@gmail.com" className="contact-button" rightSection={<IconArrowUpRight size={17} />}>
            Send me an email
          </Button>
        </Container>
      </section>
    </>
  );
}

export default HomePage;
