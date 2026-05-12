import type { ISearchUser } from "@/types/searchUsers.interface";
import { Badge, Box, Flex, Link, Text, VStack } from "@chakra-ui/react";

interface UserCardProps {
  user: ISearchUser;
}

// 🔹 Цвета для ролей
const ROLE_COLORS: Record<string, string> = {
  USER: "gray",
  TEACHER: "blue",
  ADMIN: "orange",
  DEVELOPER: "purple",
};

const ROLE_LABELS: Record<string, string> = {
  USER: "Пользователь",
  TEACHER: "Учитель",
  ADMIN: "Админ",
  DEVELOPER: "Разработчик",
};

export default function UserCard({ user }: UserCardProps) {
  return (
    <Link href={`/user/${user.id}`} textDecoration="none" w={"100%"}>
      <Box
        w={"100%"}
        p={4}
        borderRadius="xl"
        borderWidth="1px"
        borderColor={{ base: "gray.200", _dark: "gray.700" }}
        backgroundColor={{ base: "white", _dark: "gray.800" }}
        _hover={{
          shadow: "md",
          borderColor: { base: "gray.300", _dark: "gray.600" },
          transform: "translateY(-2px)",
        }}
        transition="all 0.2s"
      >
        <Flex align="center" gap={4}>
          {/* Информация */}
          <VStack align="start" flex={1}>
            <Flex justify="space-between" align="center" w="100%">
              <Text
                fontWeight="bold"
                fontSize="md"
                color={{ base: "gray.900", _dark: "gray.100" }}
              >
                {user.name}
              </Text>
              <Badge
                variant="subtle"
                colorPalette={ROLE_COLORS[user.role]}
                fontSize="2xs"
                px={2}
                py={0.5}
                borderRadius="full"
              >
                {ROLE_LABELS[user.role]}
              </Badge>
            </Flex>

            <Text fontSize="sm" color="gray.500">
              {user.username}
            </Text>

            {/* Статистика */}
            <Flex gap={4} mt={1}>
              <Text fontSize="xs" color="gray.500">
                Постов:{" "}
                <Text as="span" fontWeight="medium">
                  {user.postsCount}
                </Text>
              </Text>
              <Text fontSize="xs" color="gray.500">
                Лекций:{" "}
                <Text as="span" fontWeight="medium">
                  {user.lecturesCount}
                </Text>
              </Text>
            </Flex>
          </VStack>
        </Flex>
      </Box>
    </Link>
  );
}
