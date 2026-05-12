import { getLast } from "@/api/getLast";

import { findSearch } from "@/api/find";
import { useDebounce } from "@/hooks/useDebounce"; // Твой хук дебаунса
import {
  Box,
  Flex,
  Grid,
  Input,
  InputGroup,
  Spinner,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { TbSearch } from "react-icons/tb";
import { ContentCard } from "./components/ContentCard";
import Last from "./components/Last";

export default function Main() {
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 400);

  const { data: lastData, isLoading: isLastLoading } = useQuery({
    queryKey: ["main-last"],
    queryFn: getLast,
    staleTime: 3 * 60 * 1000,
    enabled: debouncedQuery.length === 0,
  });

  const { data: searchData, isLoading: isSearchLoading } = useQuery({
    queryKey: ["main-search", debouncedQuery],
    queryFn: () => findSearch(debouncedQuery),
    enabled: debouncedQuery.length > 0,
    staleTime: 2 * 60 * 1000,
  });

  const isLoading = isLastLoading || isSearchLoading;
  const isSearching = debouncedQuery.length > 0;

  if (isLoading) {
    return (
      <Flex h="60vh" justify="center" align="center">
        <Spinner size="xl" />
        <Text ml={4} fontSize="lg">
          Загрузка контента...
        </Text>
      </Flex>
    );
  }

  return (
    <Box
      maxW="1200px"
      mx="auto"
      px={4}
      py={8}
      animation="fade-in 500ms ease-out"
    >
      {/* 🔍 Поле поиска */}
      <VStack mb={8}>
        <InputGroup startElement={<TbSearch />}>
          <Input
            placeholder="Поиск постов и лекций..."
            variant="subtle"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </InputGroup>
      </VStack>

      {isSearching ? (
        // 🔎 РЕЗУЛЬТАТЫ ПОИСКА
        searchData?.posts?.length === 0 &&
        searchData?.lectures?.length === 0 ? (
          <Text textAlign="center" color="gray.500" mt={12} fontSize="lg">
            Ничего не найдено по запросу "{debouncedQuery}"
          </Text>
        ) : (
          <VStack align="stretch" gap={8}>
            {
              // @ts-ignore
              searchData?.posts?.length > 0 && (
                <Box>
                  <Text fontWeight="bold" mb={4} fontSize="lg">
                    Посты (
                    {
                      // @ts-ignore
                      searchData.posts.length
                    }
                    )
                  </Text>
                  <Grid
                    templateColumns={{
                      base: "1fr",
                      md: "repeat(2, 1fr)",
                      xl: "repeat(3, 1fr)",
                    }}
                    gap={4}
                  >
                    {
                      // @ts-ignore

                      searchData.posts.map((post) => (
                        <ContentCard
                          key={post.id}
                          type="post"
                          data={{
                            id: post.id,
                            title: post.title,
                            author: {
                              name: post.authorName,
                              username: post.authorUsername,
                            },
                            filesCount: post.filesCount,
                            tags: post.tags,
                          }}
                        />
                      ))
                    }
                  </Grid>
                </Box>
              )
            }

            {
              // @ts-ignore
              searchData?.lectures?.length > 0 && (
                <Box>
                  <Text fontWeight="bold" mb={4} fontSize="lg">
                    Лекции (
                    {
                      // @ts-ignore
                      searchData.lectures.length
                    }
                    )
                  </Text>
                  <Grid
                    templateColumns={{
                      base: "1fr",
                      md: "repeat(2, 1fr)",
                      xl: "repeat(3, 1fr)",
                    }}
                    gap={4}
                  >
                    {
                      // @ts-ignore
                      searchData.lectures.map((lec) => (
                        <ContentCard
                          key={lec.id}
                          type="lecture"
                          data={{
                            id: lec.id,
                            title: lec.title,
                            preview: lec.preview,
                            author: {
                              name: lec.authorName,
                              username: lec.authorUsername,
                            },
                            filesCount: lec.filesCount,
                            postsCount: lec.postsCount,
                            tags: lec.tags,
                          }}
                        />
                      ))
                    }
                  </Grid>
                </Box>
              )
            }
          </VStack>
        )
      ) : (
        lastData && (
          <Last
            last={{
              posts: lastData.posts.data,
              lectures: lastData.lectures.data,
            }}
            isLoading={false}
          />
        )
      )}
    </Box>
  );
}
