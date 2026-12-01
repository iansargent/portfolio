import { Text, Title } from '@mantine/core';

type ResumeItemProps = {
  date: string;
  role: string;
  organization: string;
  details: string;
};

function ResumeItem({ date, role, organization, details }: ResumeItemProps) {
  return (
    <div className="resume-item">
      <Text className="resume-date">{date}</Text>
      <div>
        <Title order={4}>{role}</Title>
        <Text className="resume-org">{organization}</Text>
        <Text className="resume-details">{details}</Text>
      </div>
    </div>
  );
}

export default ResumeItem;
