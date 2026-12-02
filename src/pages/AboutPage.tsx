import { Anchor, Container, Text, Title } from '@mantine/core';
import { IconArrowLeft, IconMail, IconMapPin } from '@tabler/icons-react';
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
                I'm interested in the work that turns complicated data into something people can use.
              </Text>

              <div className="about-bio">
                <Text>
                  Studying statistics at the University of Vermont taught me to be precise about what the evidence can—and can't—say. Building data systems taught me that even a sound answer is of little use if people can’t reach it reliably.
                </Text>
                <Text>
                  At the Leahy Institute for Rural Partnerships, I work on a municipal data platform that brings Census, zoning, infrastructure, and environmental data together for Vermont communities. At Corbin Advisors, I maintain Snowflake pipelines and build workflows for research tools. Different settings, same standard: the data should be dependable when someone needs it.
                </Text>
                <Text>
                  My projects range from studying crime near Washington, DC Metrorail stations to organizing Vermont Town Meeting Day records and evaluating Opportunity Zones. The methods change; the care doesn’t. I want to make assumptions visible, explain what a result means, and leave people with something they can trust and use.
                </Text>
              </div>

              <div className="about-contact-meta">
                <span><IconMapPin size={16} /> Washington, DC</span>
                <Anchor href="mailto:iansarge05@gmail.com"><IconMail size={16} /> Get in touch</Anchor>
              </div>
            </div>

            <figure className="about-portrait-card">
              <div className="about-portrait-frame">
                <img src={`${import.meta.env.BASE_URL}Ian_Sargent.jpg`} alt="Ian Sargent" />
              </div>
            </figure>
          </div>
        </Container>
      </section>
    </main>
  );
}

export default AboutPage;
