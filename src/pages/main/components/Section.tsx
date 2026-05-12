import { Box, Flex, Heading, Icon } from "@chakra-ui/react";

export function Section({ title, icon, color, children, mt = 0 }: any) {
  return (
    <Box mb={6} mt={mt}>
      <Flex align="center" gap={2} mb={4}>
        <Icon as={icon} boxSize={5} color={color} />
        <Heading size="md">{title}</Heading>
      </Flex>
      {children}
    </Box>
  );
}
