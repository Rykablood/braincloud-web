import { searchUsers } from "@/api/searchUsers";
import { useDebounce } from "@/hooks/useDebounce";
import type { ISearchUser } from "@/types/searchUsers.interface";
import {
  Box,
  Flex,
  Input,
  InputGroup,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { TbSearch } from "react-icons/tb";
import UserCard from "./components/UserCard";

export default function Users() {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 400);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["users-search", debouncedQuery],
    queryFn: () => searchUsers(debouncedQuery),
    enabled: debouncedQuery.trim().length >= 2,
    staleTime: 2 * 60 * 1000,
  });

  return (
    <Box
      maxW="1000px"
      mx="auto"
      px={4}
      py={8}
      animation="fade-in 500ms ease-out"
    >
      <Text fontSize="2xl" fontWeight="bold" mb={6}>
        Пользователи
      </Text>

      {/* 🔍 Поле поиска */}
      <InputGroup startElement={<TbSearch />} mb={8}>
        <Input
          placeholder="Поиск по имени, логину или email..."
          variant="subtle"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </InputGroup>

      {/* 🔹 Состояние загрузки */}
      {isLoading && debouncedQuery.trim().length >= 2 && (
        <Flex justify="center" py={12}>
          <Spinner size="xl" />
          <Text ml={4}>Поиск пользователей...</Text>
        </Flex>
      )}

      {/* 🔹 Состояние ошибки */}
      {isError && debouncedQuery.trim().length >= 2 && (
        <Text textAlign="center" color="red.500" py={12}>
          Не удалось выполнить поиск. Попробуйте позже.
        </Text>
      )}

      {/* 🔹 Результаты поиска */}
      {debouncedQuery.trim().length >= 2 &&
        data?.users.length === 0 &&
        !isLoading && (
          <Text textAlign="center" color="gray.500" py={12} fontSize="lg">
            Пользователи не найдены по запросу "{debouncedQuery}"
          </Text>
        )}

      {/* 🔹 Список пользователей */}
      <VStack align="stretch">
        {data?.users.map((user: ISearchUser) => (
          <UserCard key={user.id} user={user} />
        ))}
      </VStack>

      {/* 🔹 Подсказка, если поиск ещё не начат */}
      {debouncedQuery.trim().length < 2 && (
        <Text textAlign="center" color="gray.400" py={12}>
          Введите минимум 2 символа для поиска
        </Text>
      )}
    </Box>
  );
}
