import { Anchor, Container, Text, Title } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import SectionLabel from '../components/SectionLabel';

function AboutPage() {
  return (
    <Container size="lg" className="placeholder-page about-page">
      <Anchor component={Link} to="/" className="back-link"><IconArrowLeft size={15} /> Back home</Anchor>
      <SectionLabel>A LITTLE ABOUT ME</SectionLabel>
      <Title order={1}>About<span className="tomato-dot">.</span></Title>
      <div className="about-copy">
        <Text className="placeholder-description">
          I'm interested in the work that turns complicated data into something people can use. Studying statistics at the University of Vermont taught me to be precise about what the evidence can and can't say. Building data systems has taught me that even a sound answer is of little use if people can't reliably reach it.
        </Text>
        <Text className="placeholder-description">
          At the Leahy Institute for Rural Partnerships, I work on a municipal data platform that brings Census, zoning, infrastructure, and environmental data together for Vermont communities. That means building pipelines, developing indicators, and making the results easier to explore. At Corbin Advisors, I maintain Snowflake pipelines and build workflows for research tools. Different settings, same standard: the data should be dependable when someone needs it.
        </Text>
        <Text className="placeholder-description">
          My projects range from studying crime near Washington, DC Metrorail stations to organizing Vermont town meeting results and evaluating Opportunity Zones. The methods change; the care doesn't. I want to make assumptions visible, explain what a result means, and leave people with something they can trust and use.
        </Text>
      </div>
    </Container>
  );
}

export default AboutPage;
