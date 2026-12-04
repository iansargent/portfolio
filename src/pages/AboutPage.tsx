import { Anchor, Container, Text, Title } from '@mantine/core';
import { IconArrowLeft, IconBrandGithub, IconBrandLinkedin, IconMail, IconMapPin } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import SectionLabel from '../components/SectionLabel';

function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <Container size="lg" className="about-hero-container">
          <Anchor component={Link} to="/" className="about-back-link">
            <IconArrowLeft size={15} /> Back home
          </Anchor>

          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <Title order={1} className="about-title">
                About <em>Me</em>
              </Title>
              <Text className="about-deck">
                I turn data into products that people can actually use.
              </Text>

              <div className="about-bio">
                <Text>
                  Based in Washington, DC, I am an early-career data professional with experience in
                  data engineering, statistical analysis, and academic research. I hold a <span className="about-highlight">B.S. in statistics</span> from
                  the University of Vermont, where I developed my passion for statistics and data science.
                </Text>
                <Text>
                  During my time at UVM, I built the <span className="about-highlight">Vermont Data Collaborative</span>, a data tool enabling city planners
                  and local policymakers to make data-driven decisions. As an assistant statistician in the Todd Psychology
                  Lab, I analyzed experimental data and co-authored a peer-reviewed paper with PTSD and addiction treatment
                  applications.
                </Text>
                <Text>
                  I am currently a <span className="about-highlight">Data Engineer Intern</span> at Corbin Advisors, where I support capital market investor sentiment
                  research through data pipeline management, internal chatbot development, and NLP.
                </Text>
                <Text>
                  Outside of work, I enjoy riding my vintage road bike around the city, collecting watches, and reading about statistical history.
                  Did you know that William Sealy Gosset, the statistician behind the Student's t-test, published under the name
                  "Student" because Guinness Brewery did not allow its employees to publish research? Or that the Poisson
                  distribution accurately modeled the number of deaths by horse kicks in the Prussian army? Or the feud between
                  Jerzy Neyman and Ronald Fisher over confidence intervals?
                </Text>
                <Text>
                  Alright, I'll stop boring you.
                </Text>
              </div>

              <div className="about-contact-meta">
                <span><IconMapPin size={16} /> Washington, DC</span>
                <Anchor href="mailto:iansarge05@gmail.com"><IconMail size={16} /> Get in touch</Anchor>
                <Anchor href="https://www.linkedin.com/in/ian-sargent" target="_blank" rel="noreferrer"><IconBrandLinkedin size={16} /> LinkedIn</Anchor>
                <Anchor href="https://github.com/iansargent" target="_blank" rel="noreferrer"><IconBrandGithub size={16} /> GitHub</Anchor>
              </div>
            </div>

            <figure className="about-portrait-card">
              <div className="about-portrait-frame">
                <img src={`${import.meta.env.BASE_URL}images/profile/Ian_Sargent.jpg`} alt="Ian Sargent" />
              </div>
            </figure>
          </div>
        </Container>
      </section>
    </main>
  );
}

export default AboutPage;
