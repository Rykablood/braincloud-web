import type { IUserPost } from "@/types/user.interface";
import { Box, Text } from "@chakra-ui/react";
import { PostCard } from "./PostCard";

interface PostsBlockProps {
  posts: IUserPost[];
}

export default function PostsBlock({ posts }: PostsBlockProps) {
  if (posts.length === 0) {
    return (
      <Box
        p={6}
        borderRadius="2xl"
        textAlign="center"
        color="gray.500"
        animation="fade-in 500ms ease-out"
      >
        <Text fontSize="lg" fontWeight="medium">
          Постов пока нет
        </Text>
        <Text fontSize="sm" mt={1}>
          Загляните сюда позже!
        </Text>
      </Box>
    );
  }

  return (
    <Box
      p={6}
      borderRadius="2xl"
      position="relative"
      animation="fade-in 500ms ease-out"
    >
      {/* 🔹 Pinterest-сетка */}
      <Box columnCount={{ base: 1, md: 2, lg: 3, xl: 4 }} columnGap={4}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </Box>
    </Box>
  );
}
