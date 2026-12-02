import { Anchor, Text, Title } from '@mantine/core';

type ResumeItemProps = {
  date: string;
  role: string;
  organization: string;
  organizationHref?: string;
  details: string;
};

function ResumeItem({ date, role, organization, organizationHref, details }: ResumeItemProps) {
  return (
    <div className="resume-item">
      <Text className="resume-date">{date}</Text>
      <div>
        <Title order={4}>{role}</Title>
        {organizationHref ? (
          <Anchor
            href={organizationHref}
            target="_blank"
            rel="noreferrer"
            className="resume-org"
          >
            {organization}
          </Anchor>
        ) : (
          <Text className="resume-org">{organization}</Text>
        )}
        <Text className="resume-details">{details}</Text>
      </div>
    </div>
  );
}

export default ResumeItem;
