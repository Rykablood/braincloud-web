import type { IUserLecture } from "@/types/user.interface";
import {
  Badge,
  Box,
  Link as ChakraLink,
  Flex,
  Image,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { LuFileText, LuLayers } from "react-icons/lu";

interface LecturesBlockProps {
  lectures: IUserLecture[];
}

export default function LecturesBlock({ lectures }: LecturesBlockProps) {
  if (lectures.length === 0) {
    return (
      <Box
        p={6}
        borderRadius="2xl"
        textAlign="center"
        color="gray.500"
        animation="fade-in 500ms ease-out"
      >
        <Text fontSize="lg" fontWeight="medium">
          Лекций пока нет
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
      <Box
        columnCount={{ base: 1, md: 2, lg: 3, xl: 4 }}
        columnGap={4}
        columnFill="balance"
      >
        {lectures.map((lecture) => (
          <LectureCard key={lecture.id} lecture={lecture} />
        ))}
      </Box>
    </Box>
  );
}

function LectureCard({ lecture }: { lecture: IUserLecture }) {
  return (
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
      textDecoration="none"
      _hover={{ textDecoration: "none" }}
    >
      <Box
        p={4}
        borderRadius="xl"
        borderWidth="1px"
        borderColor={{ base: "gray.200", _dark: "gray.700" }}
        _hover={{
          shadow: "md",
          borderColor: { base: "cyan.300", _dark: "cyan.600" },
          transform: "translateY(-2px)",
        }}
        transition="all 0.2s"
        backgroundColor={{ base: "gray.50", _dark: "gray.800" }}
        overflow="hidden"
      >
        {/* 🔹 Превью лекции */}
        {lecture.preview && (
          <Image
            src={lecture.preview}
            alt={lecture.title}
            borderRadius="xl"
            mb={4}
            objectFit="cover"
            aspectRatio="16/9"
            display="block"
            loading="lazy"
            width="100%"
          />
        )}

        {/* 🔹 Заголовок */}
        <Box mb={3}>
          <Text
            fontWeight="bold"
            fontSize="lg"
            lineClamp={2}
            color={{ base: "gray.900", _dark: "gray.100" }}
          >
            {lecture.title}
          </Text>
        </Box>

        {/* 🔹 Статистика */}
        <Flex gap={4} mb={3} fontSize="xs" color="gray.500">
          <Flex align="center" gap={1}>
            <LuFileText size={14} />
            <Text>Постов: {lecture.postsCount}</Text>
          </Flex>
          <Flex align="center" gap={1}>
            <LuLayers size={14} />
            <Text>Файлов: {lecture.filesCount}</Text>
          </Flex>
        </Flex>

        {lecture.tags.length > 0 && (
          <>
            <Text fontSize="xs" color="gray.500" mb={2}>
              Теги:
            </Text>
            <Wrap>
              {lecture.tags.slice(0, 4).map((tag) => (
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
              {lecture.tags.length > 4 && (
                <WrapItem>
                  <Text fontSize="2xs" color="gray.400">
                    +{lecture.tags.length - 4}
                  </Text>
                </WrapItem>
              )}
            </Wrap>
          </>
        )}
      </Box>
    </Box>
  );
}
