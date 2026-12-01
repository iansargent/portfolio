import { Text } from '@mantine/core';

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <Text className="section-label">{children}</Text>;
}

export default SectionLabel;
