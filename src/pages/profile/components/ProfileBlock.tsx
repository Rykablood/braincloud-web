import {
  ROLE_COLORS,
  ROLE_LABELS,
  type IProfileData,
} from "@/types/profile.interface";
import { Badge, Box, Flex, HStack, Text, VStack } from "@chakra-ui/react";
import { LuCalendar, LuRefreshCw } from "react-icons/lu";

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

interface ProfileBlockProps {
  profile: IProfileData;
}

export default function ProfileBlock({ profile }: ProfileBlockProps) {
  return (
    <Box
      p={6}
      backgroundColor={{ base: "gray.50", _dark: "gray.800" }}
      borderRadius="xl"
      borderWidth="1px"
      borderColor={{ base: "gray.200", _dark: "gray.700" }}
      _hover={{
        shadow: "md",
        borderColor: { base: "gray.300", _dark: "gray.800" },
      }}
      transition="all 0.2s"
      position="relative"
      overflow="hidden"
      animation="fade-in 500ms ease-out"
    >
      <Box position="absolute" top={0} left={0} right={0} h="4px" />

      <Flex direction="column" h="full">
        <Flex justify="space-between" align="center" wrap="wrap" gap={4} mb={5}>
          <HStack>
            <VStack align="flex-start">
              <Text
                fontSize="2xl"
                fontWeight="bold"
                color={{ base: "gray.900", _dark: "gray.100" }}
              >
                {profile.name}
              </Text>
              <Text color="gray.500" fontSize="sm">
                username: <b>{profile.username}</b>
              </Text>
              <Text color="gray.500" fontSize="sm">
                email: <b>{profile.email}</b>
              </Text>
            </VStack>
          </HStack>

          <Badge
            bg={ROLE_COLORS[profile.role] || "gray.500"}
            px={3}
            py={1.5}
            borderRadius="full"
            color="white"
            fontWeight="medium"
            fontSize="sm"
            textTransform="uppercase"
            letterSpacing="0.5px"
          >
            {ROLE_LABELS[profile.role]}
          </Badge>
        </Flex>

        <Flex
          justify="space-between"
          align="flex-end"
          wrap="wrap"
          gap={4}
          mt="auto"
        >
          <VStack align="flex-start">
            <HStack color="gray.600">
              <LuCalendar style={{ color: "#ed8936", flexShrink: 0 }} />
              <Text fontSize="sm" color="gray.500">
                Создан:{" "}
                <Text as="span" fontWeight="semibold" color="gray.500">
                  {formatDate(profile.createdAt)}
                </Text>
              </Text>
            </HStack>
            <HStack color="gray.600">
              <LuRefreshCw style={{ color: "#ed8936", flexShrink: 0 }} />
              <Text fontSize="sm" color="gray.500">
                Обновлён:{" "}
                <Text as="span" fontWeight="semibold" color="gray.500">
                  {formatDate(profile.updatedAt)}
                </Text>
              </Text>
            </HStack>
          </VStack>
        </Flex>
      </Flex>
    </Box>
  );
}
