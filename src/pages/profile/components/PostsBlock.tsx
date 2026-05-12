import api from "@/api/axios";
import { getProfilePosts } from "@/api/getProfile.api";
import PostBlock from "@/components/PostBlock";
import { toaster } from "@/components/ui/toaster";
import { Box, Button, Spinner, Text, VStack } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

export default function PostsBlock() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["profile-post"],
    queryFn: getProfilePosts,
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
        <Text mt={2}>Загрузка постов...</Text>
      </VStack>
    );
  }

  if (isError || !data) {
    return (
      <VStack h="50vh" justify="center">
        <Text color="red.500" fontWeight="medium">
          Не удалось данные о постах. Попробуйте позже.
        </Text>
      </VStack>
    );
  }

  const handleDeletePost = async (postId: string) => {
    try {
      await api.delete(`/posts/${postId}`);

      toaster.create({
        title: "Пост удалён",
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
      <Link to="/create-post">
        <Button mb={"20px"} variant={"subtle"}>
          Создать пост
        </Button>
      </Link>
      <Box columnCount={{ base: 1, md: 2, lg: 3, xl: 4 }} columnGap={6}>
        {data.map((post) => (
          <PostBlock key={post.id} post={post} onDelete={handleDeletePost} />
        ))}
      </Box>
    </Box>
  );
}
