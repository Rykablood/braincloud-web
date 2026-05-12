import type { IUserPost } from "@/types/user.interface";
import { Badge, Box, Flex, Link, Text, Wrap, WrapItem } from "@chakra-ui/react";
import { LuFile } from "react-icons/lu";

export function PostCard({ post }: { post: IUserPost }) {
  return (
    <Link
      href={`/post/${post.id}`}
      textDecoration="none"
      display="block"
      mb={4}
    >
      <Box
        mb={"10px"}
        breakInside="avoid"
        p={4}
        borderRadius="xl"
        borderWidth="1px"
        borderColor={{ base: "gray.200", _dark: "gray.700" }}
        backgroundColor={{ base: "white", _dark: "gray.800" }}
        transition="all 0.2s"
        _hover={{
          shadow: "md",
          borderColor: { base: "cyan.300", _dark: "cyan.600" },
          transform: "translateY(-2px)",
        }}
        display="block"
        width="100%"
      >
        {/* Заголовок */}
        <Text
          fontWeight="bold"
          fontSize="md"
          lineClamp={2}
          mb={3}
          color={{ base: "gray.900", _dark: "gray.100" }}
        >
          {post.title}
        </Text>

        {/* Автор */}
        <Flex align="center" gap={2} mb={3}></Flex>

        {post.tags.length > 0 && (
          <Wrap mb={3}>
            {post.tags.slice(0, 4).map((tag) => (
              <WrapItem key={tag}>
                <Badge
                  variant="subtle"
                  backgroundColor="cyan.500"
                  color="white"
                  fontSize="2xs"
                  borderRadius="full"
                  px={2}
                  py={0.5}
                  fontWeight="medium"
                >
                  {tag}
                </Badge>
              </WrapItem>
            ))}
            {post.tags.length > 4 && (
              <WrapItem>
                <Text fontSize="2xs" color="gray.400">
                  +{post.tags.length - 4}
                </Text>
              </WrapItem>
            )}
          </Wrap>
        )}

        <Flex
          justify="space-between"
          align="center"
          pt={3}
          borderTopWidth="1px"
          borderColor={{ base: "gray.100", _dark: "gray.700" }}
        >
          <Flex align="center" gap={1} fontSize="xs" color="gray.500">
            <LuFile size={14} />
            <Text>{post.filesCount}</Text>
          </Flex>
          <Text fontSize="xs" color="gray.400">
            {new Date(post.createdAt).toLocaleDateString("ru-RU", {
              day: "numeric",
              month: "short",
            })}
          </Text>
        </Flex>
      </Box>
    </Link>
  );
}
