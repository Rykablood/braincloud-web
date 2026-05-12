import api from "@/api/axios";
import { getProfileLectures } from "@/api/getProfile.api";
import LectureBlock from "@/components/LectureBlock";
import { toaster } from "@/components/ui/toaster";
import { Box, Button, Spinner, Text, VStack } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

export default function LecturesBlock() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["profile-lecture"],
    queryFn: getProfileLectures,
    staleTime: 3 * 60 * 1000,
    refetchInterval: 3 * 60 * 1000,
    refetchIntervalInBackground: true,
    refetchOnReconnect: true,
    refetchOnWindowFocus: true,
  });

  if (isLoading) {
    return (
      <VStack h="50vh" justify="center">
        <Spinner size="xl" />
        <Text mt={2}>Загрузка лекций...</Text>
      </VStack>
    );
  }

  if (isError || !data) {
    return (
      <VStack h="50vh" justify="center">
        <Text color="red.500" fontWeight="medium">
          Не удалось загрузить данные о лекциях. Попробуйте позже.
        </Text>
      </VStack>
    );
  }

  const handleDeletePost = async (postId: string) => {
    try {
      await api.delete(`/lectures/${postId}`);
      toaster.create({
        title: "Лекция удалена",
        type: "info",
        closable: true,
      });
      refetch();
    } catch (error) {
      console.error("Ошибка удаления:", error);
      toaster.create({
        title: "Ошибка при удалении!",
        type: "error",
        closable: true,
      });
    }
  };
  return (
    <Box
      p={6}
      borderRadius="2xl"
      position="relative"
      animation="fade-in 500ms ease-out"
    >
      <Link to="/create-lecture">
        <Button mb={"20px"} variant={"subtle"}>
          Создать лекцию
        </Button>
      </Link>
      <Box
        columnCount={{ base: 1, md: 2, lg: 3, xl: 4 }}
        columnGap={4}
        columnFill="balance"
      >
        {data.map((lecture) => (
          <LectureBlock
            key={lecture.id}
            lecture={lecture}
            onDelete={handleDeletePost}
          />
        ))}
      </Box>
    </Box>
  );
}
