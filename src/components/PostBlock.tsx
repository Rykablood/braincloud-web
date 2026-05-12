// components/PostBlock.tsx
import {
  POST_COLORS,
  POST_LABELS,
  type IProfilePosts,
} from "@/types/posts.interface";
import {
  Badge,
  Box,
  Flex,
  IconButton,
  Image,
  Link,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { LuPaperclip, LuTrash2 } from "react-icons/lu";

interface PostBlockProps {
  post: IProfilePosts;
  onDelete?: (postId: string) => void;
}

export default function PostBlock({ post, onDelete }: PostBlockProps) {
  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onDelete?.(post.id);
  };

  return (
    <Box
      display="inline-block"
      width="100%"
      breakInside="avoid"
      pageBreakInside="avoid"
      mb={6}
      position="relative"
      borderRadius="xl"
      borderWidth="1px"
      borderColor={{ base: "gray.200", _dark: "gray.700" }}
      _hover={{
        shadow: "md",
        borderColor: { base: "gray.300", _dark: "gray.800" },
      }}
      transition="all 0.2s"
      backgroundColor={{ base: "gray.50", _dark: "gray.800" }}
    >
      <Link href={`/post/${post.id}`} textDecoration="none">
        <Box p={4} pr={onDelete ? 8 : 4}>
          {onDelete && (
            <IconButton
              aria-label="Удалить пост"
              size="xs"
              variant="subtle"
              color="gray.400"
              _hover={{
                color: "red.500",
                backgroundColor: "red.50",
                _dark: { backgroundColor: "red.900/30" },
              }}
              _active={{ scale: 0.95 }}
              position="absolute"
              top={3}
              right={3}
              zIndex={2}
              onClick={handleDeleteClick}
            >
              <LuTrash2 />
            </IconButton>
          )}

          {/* Заголовок */}
          <Box
            mb={3}
            display="flex"
            justifyContent="space-between"
            alignItems="start"
            maxWidth="100%"
          >
            <Text
              fontWeight="bold"
              fontSize="lg"
              lineClamp="1"
              color={{ base: "gray.900", _dark: "gray.100" }}
            >
              {post.title}
            </Text>
          </Box>

          <Badge backgroundColor={POST_COLORS[post.status]} color="white">
            {POST_LABELS[post.status]}
          </Badge>

          <Box mt={4} mb={4} />

          {/* Файлы */}
          {
            // @ts-ignore
            post.files?.length > 0 && (
              <Box mb={3}>
                <Text fontSize="xs" color="gray.500" mb={2}>
                  Файлы:
                </Text>
                <Wrap>
                  {
                    // @ts-ignore
                    post.files.map((file) => {
                      const { file: fileData } = file;
                      return (
                        <WrapItem key={fileData.id}>
                          {fileData.mimeType?.startsWith("image") ? (
                            <Image
                              src={fileData.url}
                              alt={fileData.originalName}
                              boxSize="50px"
                              objectFit="cover"
                              borderRadius="md"
                              cursor="pointer"
                              onClick={(e) => {
                                e.stopPropagation();
                                window.open(fileData.url, "_blank");
                              }}
                            />
                          ) : (
                            <Flex
                              alignItems="center"
                              gap={1}
                              fontSize="xs"
                              color={{ base: "blue.500", _dark: "blue.300" }}
                              textDecoration="none"
                              _hover={{ textDecoration: "underline" }}
                              maxWidth="100%"
                            >
                              <LuPaperclip size={16} />
                              <Text lineClamp={1}>{fileData.originalName}</Text>
                            </Flex>
                          )}
                        </WrapItem>
                      );
                    })
                  }
                </Wrap>
              </Box>
            )
          }

          {/* Теги */}
          {
            // @ts-ignore
            post.tags?.length > 0 && (
              <>
                <Text fontSize="xs" color="gray.500" mb={2}>
                  Теги:
                </Text>
                <Wrap>
                  {
                    // @ts-ignore
                    post.tags.map((tag) => (
                      <WrapItem key={tag}>
                        <Badge
                          variant="subtle"
                          backgroundColor={POST_COLORS[post.status]}
                          color="white"
                          fontSize="xs"
                          borderRadius="full"
                          px={2}
                        >
                          {tag}
                        </Badge>
                      </WrapItem>
                    ))
                  }
                </Wrap>
              </>
            )
          }
        </Box>
      </Link>
    </Box>
  );
}
