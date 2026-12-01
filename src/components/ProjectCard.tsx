import { Link } from 'react-router-dom';
import { Text, Title } from '@mantine/core';
import { IconArrowUpRight } from '@tabler/icons-react';

type ProjectCardProps = {
  title: string;
  type: string;
  description: string;
  tags: string;
  to: string;
};

function ProjectCard({ title, type, description, tags, to }: ProjectCardProps) {
  return (
    <Link to={to} className="project-card">
      <div className="project-card-top"><IconArrowUpRight size={19} /></div>
      <div className="project-card-content">
        <Text className="project-type">{type}</Text>
        <Title order={3}>{title}</Title>
        <Text className="project-description">{description}</Text>
      </div>
      <div className="project-tags">{tags}</div>
    </Link>
  );
}

export default ProjectCard;
