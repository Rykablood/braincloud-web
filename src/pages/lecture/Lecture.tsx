import { getLectureById } from "@/api/getLecture";
import { Prose } from "@/components/ui/prose";
import type { ILecture } from "@/types/lectures.interface";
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
import { LuExternalLink, LuFile } from "react-icons/lu";
import { useNavigate, useParams } from "react-router";

// 🔹 Хелпер: определяем тип файла
const getFileType = (mimeType: string) => {
  if (mimeType.startsWith("image/")) return "image";
  if (mimeType.startsWith("video/")) return "video";
  return "file";
};

export default function Lecture() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery<ILecture>({
    queryKey: ["lecture", id],
    queryFn: () => getLectureById(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <Flex h="50vh" justify="center" align="center">
        <Spinner size="xl" />
        <Text ml={4}>Загрузка лекции...</Text>
      </Flex>
    );
  }

  if (isError || !data) {
    return (
      <Flex h="50vh" justify="center" align="center">
        <Text color="red.500" fontWeight="medium">
          Не удалось загрузить лекцию
        </Text>
      </Flex>
    );
  }

  return (
    <Box maxW="900px" mx="auto" p={6} animation="fade-in 500ms ease-out">
      {/* 🔹 Карточка лекции */}
      <Box
        p={6}
        borderRadius="xl"
        borderWidth="1px"
        borderColor={{ base: "gray.200", _dark: "gray.700" }}
        backgroundColor={{ base: "white", _dark: "gray.800" }}
        shadow="sm"
      >
        {/* Превью лекции */}
        {data.preview && (
          <Box mb={6} borderRadius="xl" overflow="hidden">
            <Image
              src={data.preview}
              alt={data.title}
              w="100%"
              maxH="400px"
              objectFit="cover"
            />
          </Box>
        )}

        {/* Автор лекции */}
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

        {/* Заголовок лекции */}
        <Heading
          size="lg"
          mb={4}
          color={{ base: "gray.900", _dark: "gray.100" }}
        >
          {data.title}
        </Heading>

        {/* Текст лекции (HTML из RichTextEditor) */}
        <Prose
          fontSize="md"
          color={{ base: "gray.700", _dark: "gray.300" }}
          lineHeight="tall"
          mb={6}
          dangerouslySetInnerHTML={{ __html: data.text }}
        />

        {/* 🔹 Файлы лекции */}
        {data.files && data.files.length > 0 && (
          <Box mb={6}>
            <Text fontWeight="medium" mb={3} fontSize="sm">
              Материалы лекции:
            </Text>
            <Wrap>
              {data.files.map(({ file }, idx) => {
                const type = getFileType(file.mimeType);
                return (
                  <WrapItem key={idx}>
                    {type === "image" ? (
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

        {/* 🔹 Теги лекции */}
        {data.tags && data.tags.length > 0 && (
          <Wrap mb={6}>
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

      {/* 🔹 Список постов в лекции */}
      {data.posts && data.posts.length > 0 && (
        <Box mt={8}>
          <Heading
            size="md"
            mb={4}
            color={{ base: "gray.900", _dark: "gray.100" }}
          >
            Посты в этой лекции
          </Heading>

          <VStack align="stretch">
            {data.posts.map(({ post }) => (
              <Box
                key={post.id}
                p={4}
                borderRadius="lg"
                borderWidth="1px"
                borderColor={{ base: "gray.200", _dark: "gray.700" }}
                backgroundColor={{ base: "gray.50", _dark: "gray.800" }}
                _hover={{
                  shadow: "md",
                  borderColor: { base: "gray.300", _dark: "gray.600" },
                  cursor: "pointer",
                }}
                transition="all 0.2s"
                onClick={() => navigate(`/post/${post.id}`)}
              >
                <Flex justify="space-between" align="start" gap={4}>
                  {/* Информация о посте */}
                  <VStack align="start" flex={1}>
                    <Text
                      fontWeight="medium"
                      fontSize="md"
                      color={{ base: "gray.900", _dark: "gray.100" }}
                    >
                      {post.title}
                    </Text>
                    <Text fontSize="sm" color="gray.500">
                      Автор: {post.user.name} ({post.user.username})
                    </Text>
                  </VStack>

                  {/* Статус поста (опционально) */}
                  {post.status && (
                    <Badge
                      variant="subtle"
                      colorPalette={
                        post.status === "APPROVED"
                          ? "green"
                          : post.status === "REJECTED"
                            ? "red"
                            : "yellow"
                      }
                      fontSize="xs"
                      px={2}
                      py={1}
                    >
                      {post.status === "APPROVED"
                        ? "Одобрен"
                        : post.status === "REJECTED"
                          ? "Отклонён"
                          : "На рассмотрении"}
                    </Badge>
                  )}

                  {/* Иконка перехода */}
                  <LuExternalLink size={18} color="gray.400" />
                </Flex>
              </Box>
            ))}
          </VStack>
        </Box>
      )}
    </Box>
  );
}
