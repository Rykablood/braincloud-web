import { getPostById } from "@/api/getPost";
import { Prose } from "@/components/ui/prose";
import type { IPost } from "@/types/posts.interface";
import {
  Badge,
  Box,
  Flex,
  Heading,
  Image,
  Link,
  Spinner,
  Text,
  VStack,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import { LuFile } from "react-icons/lu";
import { useParams } from "react-router";

const getFileType = (mimeType: string) => {
  if (mimeType.startsWith("image/")) return "image";
  if (mimeType.startsWith("video/")) return "video";
  return "file";
};

export default function Post() {
  const { id } = useParams();

  const { data, isLoading, isError } = useQuery<IPost>({
    queryKey: ["post", id],
    queryFn: () => getPostById(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <Flex h="50vh" justify="center" align="center">
        <Spinner size="xl" />
        <Text ml={4}>Загрузка поста...</Text>
      </Flex>
    );
  }

  if (isError || !data) {
    return (
      <Flex h="50vh" justify="center" align="center">
        <Text color="red.500" fontWeight="medium">
          Не удалось загрузить пост
        </Text>
      </Flex>
    );
  }

  return (
    <Box maxW="800px" mx="auto" p={6} animation="fade-in 500ms ease-out">
      {/* 🔹 Карточка поста */}
      <Box
        p={6}
        borderRadius="xl"
        borderWidth="1px"
        borderColor={{ base: "gray.200", _dark: "gray.700" }}
        backgroundColor={{ base: "white", _dark: "gray.800" }}
        shadow="sm"
      >
        {/* Заголовок + автор */}
        <Flex align="center" gap={3} mb={4}>
          <VStack align="start">
            <Text fontWeight="medium" fontSize="sm">
              {data.user.name}
            </Text>
            <Text fontSize="xs" color="gray.500">
              {data.user.username}
            </Text>
          </VStack>
        </Flex>

        {/* Заголовок поста */}
        <Heading
          size="lg"
          mb={4}
          color={{ base: "gray.900", _dark: "gray.100" }}
        >
          {data.title}
        </Heading>

        {/* Текст поста */}
        <Prose
          fontSize="md"
          color={{ base: "gray.700", _dark: "gray.300" }}
          lineHeight="tall"
          whiteSpace="pre-wrap"
          mb={6}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />

        {/* Файлы */}
        {data.files && data.files.length > 0 && (
          <Box mb={6}>
            <Text fontWeight="medium" mb={3} fontSize="sm">
              Материалы:
            </Text>
            <Wrap>
              {data.files.map(({ file }, idx) => {
                const type = getFileType(file.mimeType);

                return (
                  <WrapItem key={idx}>
                    {type === "image" ? (
                      // Изображение
                      <Box
                        borderRadius="md"
                        overflow="hidden"
                        borderWidth="1px"
                        borderColor={{ base: "gray.200", _dark: "gray.700" }}
                      >
                        <Image
                          src={file.url}
                          alt={file.originalName}
                          boxSize="120px"
                          objectFit="cover"
                          cursor="pointer"
                          onClick={() => window.open(file.url, "_blank")}
                          _hover={{ opacity: 0.9 }}
                        />
                      </Box>
                    ) : type === "video" ? (
                      // Видео
                      <Box
                        borderRadius="md"
                        overflow="hidden"
                        borderWidth="1px"
                        borderColor={{ base: "gray.200", _dark: "gray.700" }}
                      >
                        <video
                          src={file.url}
                          controls
                          style={{ width: "200px", height: "auto" }}
                        />
                      </Box>
                    ) : (
                      // Другой файл
                      <Link
                        href={file.url}
                        display="flex"
                        alignItems="center"
                        gap={2}
                        fontSize="sm"
                        color={{ base: "blue.500", _dark: "blue.300" }}
                        textDecoration="none"
                        _hover={{ textDecoration: "underline" }}
                        p={2}
                        borderRadius="md"
                        backgroundColor={{ base: "gray.50", _dark: "gray.700" }}
                        borderWidth="1px"
                        borderColor={{ base: "gray.200", _dark: "gray.600" }}
                        target="_blank"
                      >
                        <LuFile size={18} />
                        <Text maxW="150px">{file.originalName}</Text>
                      </Link>
                    )}
                  </WrapItem>
                );
              })}
            </Wrap>
          </Box>
        )}

        {/* Теги */}
        {data.tags && data.tags.length > 0 && (
          <Wrap>
            {data.tags.map((tag, idx) => (
              <WrapItem key={idx}>
                <Badge
                  variant="subtle"
                  backgroundColor="orange.500"
                  color="white"
                  fontSize="xs"
                  borderRadius="full"
                  px={3}
                  py={1}
                >
                  {tag}
                </Badge>
              </WrapItem>
            ))}
          </Wrap>
        )}
      </Box>
    </Box>
  );
}
