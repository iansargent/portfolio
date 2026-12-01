import { Anchor, Badge, Container, Paper, Text, Title } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import SectionLabel from './SectionLabel';

type PlaceholderPageProps = {
  title: string;
  eyebrow: string;
  description: string;
};

function PlaceholderPage({ title, eyebrow, description }: PlaceholderPageProps) {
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

export default PlaceholderPage;
