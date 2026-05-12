// components/LectureBlock.tsx
import type { IProfileLectures } from "@/types/lectures.interface";
import { POST_COLORS, POST_LABELS } from "@/types/posts.interface";
import {
  Badge,
  Box,
  Link as ChakraLink,
  IconButton,
  Image, // 🔹 Переименовываем, чтобы не было конфликта
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { LuTrash2 } from "react-icons/lu";

interface LectureBlockProps {
  lecture: IProfileLectures;
  onDelete?: (lectureId: string) => void;
}

export default function LectureBlock({ lecture, onDelete }: LectureBlockProps) {
  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onDelete?.(lecture.id);
  };

  return (
    // 🔹 Внешний Box теперь сам является ссылкой через as={ChakraLink}
    <Box
      as={ChakraLink}
      //@ts-ignore
      href={`/lecture/${lecture.id}`}
      display="block"
      width="100%"
      breakInside="avoid"
      pageBreakInside="avoid"
      mb={6}
      position="relative"
      textDecoration="none" // Убираем подчёркивание ссылки
      _hover={{ textDecoration: "none" }}
    >
      <Box
        p={4}
        borderRadius="xl"
        borderWidth="1px"
        borderColor={{ base: "gray.200", _dark: "gray.700" }}
        _hover={{
          shadow: "md",
          borderColor: { base: "gray.300", _dark: "gray.800" },
        }}
        transition="all 0.2s"
        backgroundColor={{ base: "gray.50", _dark: "gray.800" }}
        pr={onDelete ? 8 : 4}
        overflow="hidden"
      >
        {/* Кнопка удаления — поверх ссылки */}
        {onDelete && (
          <IconButton
            aria-label="Удалить лекцию"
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
            as="button"
            type="button"
          >
            <LuTrash2 />
          </IconButton>
        )}

        {/* Превью */}
        <Image
          src={lecture.preview}
          alt={lecture.title}
          borderRadius="xl"
          mb={4}
          objectFit="cover"
          aspectRatio="16/9"
          display="block"
        />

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
            lineClamp="2"
            color={{ base: "gray.900", _dark: "gray.100" }}
          >
            {lecture.title}
          </Text>
        </Box>

        {/* Статус */}
        <Badge backgroundColor={POST_COLORS[lecture.status]} color="white">
          {POST_LABELS[lecture.status]}
        </Badge>

        {/* Статистика */}
        <Box mt={3} fontSize="xs" color="gray.500">
          {lecture.postsCount > 0 && <Text>Постов: {lecture.postsCount}</Text>}
          {lecture.filesCount > 0 && <Text>Файлов: {lecture.filesCount}</Text>}
        </Box>

        {/* Теги */}
        {
          // @ts-ignore
          lecture.tags?.length > 0 && (
            <>
              <Text fontSize="xs" color="gray.500" mb={2} mt={3}>
                Теги:
              </Text>
              <Wrap>
                {
                  // @ts-ignore
                  lecture.tags.map((tag) => (
                    <WrapItem key={tag}>
                      <Badge
                        variant="subtle"
                        backgroundColor={POST_COLORS[lecture.status]}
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
    </Box>
  );
}
