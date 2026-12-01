import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import {
  Anchor, Badge, Button, Container, Divider, Group, Paper, Stack, Text, Title
} from '@mantine/core';
import {
  IconArrowDown, IconArrowUpRight, IconBrandGithub, IconBrandLinkedin,
  IconMail, IconMapPin, IconDownload, IconArrowLeft
} from '@tabler/icons-react';

const NAVY = '#000080';
const TOMATO = '#FF6347';

function SiteHeader() {
  return (
    <header className="site-header">
      <Container size="lg" className="header-inner">
        <Link to="/" className="wordmark" aria-label="Ian Sargent home">
          IS<span>.</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link to="/projects">Projects</Link>
          <Link to="/writing">Writing</Link>
          <Link to="/about">About</Link>
        </nav>
        <Anchor href="mailto:iansarge05@gmail.com" className="header-contact">
          Get in touch <IconArrowUpRight size={15} />
        </Anchor>
      </Container>
    </header>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <Text className="section-label">{children}</Text>;
}

function HomePage() {
  const scrollToResume = () => {
    document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section className="hero">
        <Container size="lg" className="hero-grid">
          <div className="hero-copy">
            <Group gap={9} className="eyebrow">
              <span className="eyebrow-dot" />
              <span>DATA · STATISTICS · ENGINEERING</span>
            </Group>
            <Title order={1} className="hero-title">
              Making sense<br />of <em>complex data.</em>
            </Title>
            <Text className="hero-subtitle">
              I'm Ian Sargent, a data professional working at the intersection
              of statistical analysis, data engineering, and software development.
              I like turning messy, complicated information into useful tools and insights.
            </Text>
            <Group gap="sm" mt={30} className="hero-actions">
              <Button component={Link} to="/projects" className="primary-button" rightSection={<IconArrowUpRight size={17} />}>
                Explore my work
              </Button>
              <Button variant="subtle" color="navy" onClick={scrollToResume} rightSection={<IconArrowDown size={16} />}>
                View résumé
              </Button>
            </Group>
            <Group gap={20} mt={34} className="social-links">
              <Anchor href="https://github.com/" target="_blank" rel="noreferrer"><IconBrandGithub size={17} /> GitHub</Anchor>
              <Anchor href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><IconBrandLinkedin size={17} /> LinkedIn</Anchor>
              <Anchor href="mailto:iansarge05@gmail.com"><IconMail size={17} /> Email</Anchor>
            </Group>
          </div>

          <div className="portrait-wrap">
            <div className="portrait-frame">
              <img src={`${import.meta.env.BASE_URL}profile-placeholder.svg`} alt="Portrait placeholder for Ian Sargent" className="portrait" />
              <div className="portrait-caption">
                <span className="caption-kicker">BASED IN</span>
                <span><IconMapPin size={14} /> Washington, DC</span>
              </div>
            </div>
            <div className="portrait-note">Curious by nature.<br />Analytical by training.</div>
            <span className="decorative-star">✳</span>
          </div>
        </Container>
        <button className="scroll-cue" onClick={scrollToResume} aria-label="Scroll to résumé">
          <span>SCROLL TO EXPLORE</span><IconArrowDown size={16} />
        </button>
      </section>

      <section className="intro-strip">
        <Container size="lg" className="intro-inner">
          <p>I work across the full data lifecycle — from <strong>raw data and statistical methods</strong> to <strong>production tools and clear communication.</strong></p>
          <div className="skill-tags">
            {['Python', 'SQL', 'Statistics', 'Data Engineering', 'React', 'Visualization'].map(tag => <span key={tag}>{tag}</span>)}
          </div>
        </Container>
      </section>

      <section className="work-section" id="work">
        <Container size="lg">
          <div className="section-heading">
            <div><SectionLabel>SELECTED WORK</SectionLabel><Title order={2}>A few things I've worked on.</Title></div>
            <Anchor component={Link} to="/projects" className="text-link">All projects <IconArrowUpRight size={16} /></Anchor>
          </div>
          <div className="project-grid">
            <ProjectCard number="01" title="Vermont Data Collaborative" type="DATA PLATFORM" description="A public-facing municipal data platform bringing together Census, zoning, infrastructure, and environmental data for Vermont communities." tags="Python · DuckDB · FastAPI · React" to="/projects" featured />
            <ProjectCard number="02" title="Crime Near Transit" type="STATISTICAL MODELING" description="A spatial analysis of crime counts near Washington, DC Metrorail stations using fixed-effects negative binomial regression." tags="R · Econometrics · GIS" to="/projects" />
            <ProjectCard number="03" title="Town Meeting Results" type="DATA VISUALIZATION" description="A municipal election analytics platform covering 247 Vermont towns and a decade of historical results." tags="Data Engineering · React · Visualization" to="/projects" />
          </div>
        </Container>
      </section>

      <section className="resume-section" id="resume">
        <Container size="lg">
          <div className="section-heading resume-heading">
            <div><SectionLabel>THE SHORT VERSION</SectionLabel><Title order={2}>Experience & education.</Title></div>
            <Button component="a" href={`${import.meta.env.BASE_URL}Ian-Sargent-Resume.pdf`} target="_blank" rel="noreferrer" variant="outline" color="navy" leftSection={<IconDownload size={16} />}>
              Download résumé
            </Button>
          </div>
          <div className="resume-layout">
            <div className="resume-main">
              <ResumeItem date="OCT 2026 — PRESENT" role="Data Engineer Intern" organization="Corbin Advisors" details="Maintain Snowflake data pipelines, support investor sentiment research, and build data workflows for internal research tools." />
              <ResumeItem date="JAN 2025 — PRESENT" role="Data Scientist" organization="Leahy Institute for Rural Partnerships" details="Built a full-stack municipal data platform, engineered multi-source ETL pipelines, and developed statistical indicators for Vermont communities." />
              <ResumeItem date="SEP 2025 — MAY 2026" role="Assistant Statistician" organization="Todd Lab · University of Vermont" details="Conducted frequentist and Bayesian analyses of behavioral neuroscience datasets." />
              <ResumeItem date="JUN 2024 — AUG 2024" role="Data Analytics Intern" organization="GreatBlue Research" details="Designed and analyzed client surveys, built reporting dashboards, and automated workflows to reduce processing time by 90%." />
            </div>
            <aside className="education-card">
              <SectionLabel>EDUCATION</SectionLabel>
              <Title order={3}>University of Vermont</Title>
              <Text fw={600} c="navy">B.S. Statistics</Text>
              <Text className="muted-copy">Burlington, Vermont</Text>
              <Divider my="lg" color="#dedbd4" />
              <div className="education-stat"><strong>3.96</strong><span>GPA</span></div>
              <Text size="sm" className="muted-copy">Outstanding Statistics Undergraduate Award, 2025/2026</Text>
              <Divider my="lg" color="#dedbd4" />
              <SectionLabel>TOOLS I USE</SectionLabel>
              <div className="tool-cloud">
                {['Python', 'SQL', 'R', 'Snowflake', 'DuckDB', 'FastAPI', 'React', 'TypeScript', 'Power BI', 'Git'].map(tool => <span key={tool}>{tool}</span>)}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="contact-band">
        <Container size="lg" className="contact-inner">
          <div><SectionLabel>HAVE A GOOD DATA PROBLEM?</SectionLabel><Title order={2}>Let's talk.</Title><Text>I'm always happy to connect about data, research, and interesting technical work.</Text></div>
          <Button component="a" href="mailto:iansarge05@gmail.com" className="contact-button" rightSection={<IconArrowUpRight size={17} />}>Send me an email</Button>
        </Container>
      </section>
    </>
  );
}

function ProjectCard({ number, title, type, description, tags, to, featured = false }: {
  number: string; title: string; type: string; description: string; tags: string; to: string; featured?: boolean;
}) {
  return (
    <Link to={to} className={`project-card ${featured ? 'featured' : ''}`}>
      <div className="project-card-top"><span>{number} / 03</span><IconArrowUpRight size={19} /></div>
      <div className="project-card-content">
        <Text className="project-type">{type}</Text>
        <Title order={3}>{title}</Title>
        <Text className="project-description">{description}</Text>
      </div>
      <div className="project-tags">{tags}</div>
    </Link>
  );
}

function ResumeItem({ date, role, organization, details }: { date: string; role: string; organization: string; details: string }) {
  return (
    <div className="resume-item">
      <Text className="resume-date">{date}</Text>
      <div><Title order={4}>{role}</Title><Text className="resume-org">{organization}</Text><Text className="resume-details">{details}</Text></div>
    </div>
  );
}

function PlaceholderPage({ title, eyebrow, description }: { title: string; eyebrow: string; description: string }) {
  return (
    <Container size="lg" className="placeholder-page">
      <Anchor component={Link} to="/" className="back-link"><IconArrowLeft size={15} /> Back home</Anchor>
      <SectionLabel>{eyebrow}</SectionLabel>
      <Title order={1}>{title}<span className="tomato-dot">.</span></Title>
      <Text className="placeholder-description">{description}</Text>
      <Paper className="coming-soon" radius="lg">
        <Badge color="tomato" variant="light">IN PROGRESS</Badge>
        <Title order={3}>This page is taking shape.</Title>
        <Text c="dimmed">Check back soon for project write-ups, technical notes, and more detail.</Text>
      </Paper>
    </Container>
  );
}

function App() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => document.getElementById(id)?.scrollIntoView(), 80);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<PlaceholderPage eyebrow="THE PORTFOLIO" title="Projects" description="A closer look at the systems I've built, questions I've investigated, and data problems I've worked through." />} />
          <Route path="/writing" element={<PlaceholderPage eyebrow="NOTES & IDEAS" title="Writing" description="Technical notes on data engineering, statistical methods, visualization, and the process of building useful tools." />} />
          <Route path="/about" element={<PlaceholderPage eyebrow="A LITTLE ABOUT ME" title="About" description="My background, interests, approach to problem-solving, and the experiences that shape my work." />} />
          <Route path="*" element={<PlaceholderPage eyebrow="404" title="Page not found" description="That page doesn't exist yet. Head back home to explore." />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <Container size="lg" className="footer-inner">
          <span className="footer-mark">IS<span>.</span></span>
          <Text>© {new Date().getFullYear()} Ian Sargent</Text>
          <Group gap="md">
            <Anchor href="mailto:iansarge05@gmail.com">Email</Anchor>
            <Anchor href="https://github.com/" target="_blank" rel="noreferrer">GitHub</Anchor>
            <Anchor href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</Anchor>
          </Group>
        </Container>
      </footer>
    </div>
  );
}

export default App;
