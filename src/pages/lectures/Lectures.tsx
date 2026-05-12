// Lectures.tsx
import { getLatestLectures } from "@/api/lectures";
import { Box, Container, Flex, Heading, Spinner, Text } from "@chakra-ui/react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import LectureCard from "./components/LectureCard";

export default function Lectures() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: ["lectures-latest"],
    queryFn: ({ pageParam = 0 }) => getLatestLectures(pageParam as number, 25),
    getNextPageParam: (lastPage, allPages) => {
      const totalLoaded = allPages.reduce((acc, page) => acc + page.length, 0);
      // Если сервер вернул меньше 25 → это последняя страница
      return lastPage.length >= 25 ? totalLoaded : undefined;
    },
    initialPageParam: 0,
    staleTime: 5 * 60 * 1000, // Кэш на 5 минут
    refetchOnWindowFocus: false,
  });

  // 🔍 Intersection Observer для автоскролла
  const observerTarget = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 1.0 },
    );
    if (observerTarget.current) observer.observe(observerTarget.current);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isLoading) {
    return (
      <Flex h="60vh" justify="center" align="center">
        <Spinner size="xl" />
        <Text ml={4} fontSize="lg">
          Загрузка лекций...
        </Text>
      </Flex>
    );
  }

  if (isError) {
    return (
      <Flex h="60vh" justify="center" align="center">
        <Text color="red.500" fontWeight="medium" fontSize="lg">
          Не удалось загрузить лекции. Попробуйте позже.
        </Text>
      </Flex>
    );
  }

  const allLectures = data?.pages.flat() || [];

  return (
    <Container maxW="1200px" py={8} animation="fade-in 500ms ease-out">
      <Heading size="lg" mb={6} textAlign="center">
        Лекции
      </Heading>

      {allLectures.length === 0 ? (
        <Text textAlign="center" color="gray.500" py={12} fontSize="lg">
          Лекций пока нет. Загляните позже!
        </Text>
      ) : (
        <>
          <Box columnCount={{ base: 1, md: 2, lg: 3, xl: 4 }} columnGap={4}>
            {allLectures.map((lecture) => (
              <LectureCard key={lecture.id} lecture={lecture} />
            ))}
          </Box>

          <div
            ref={observerTarget}
            style={{ height: "20px", marginTop: "20px" }}
          />

          {isFetchingNextPage && (
            <Flex justify="center" py={6}>
              <Spinner size="md" />
              <Text ml={2} color="gray.500">
                Загрузка...
              </Text>
            </Flex>
          )}
        </>
      )}
    </Container>
  );
}
