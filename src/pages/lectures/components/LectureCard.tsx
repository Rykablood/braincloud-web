import type { ISearchLecture } from "@/types/search.interface";
import {
  Badge,
  Box,
  Image,
  Link,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { TbBook2, TbFile } from "react-icons/tb";

interface LectureCardProps {
  lecture: ISearchLecture;
}

export default function LectureCard({ lecture }: LectureCardProps) {
  return (
    <Link
      href={`/lecture/${lecture.id}`}
      textDecoration="none"
      display="block"
      mb={4}
    >
      <Box
        breakInside="avoid"
        borderRadius="xl"
        borderWidth="1px"
        borderColor={{ base: "gray.200", _dark: "gray.700" }}
        overflow="hidden"
        backgroundColor={{ base: "gray.50", _dark: "gray.800" }}
        transition="all 0.2s"
        _hover={{
          shadow: "md",
          borderColor: { base: "gray.300", _dark: "gray.600" },
          transform: "translateY(-2px)",
        }}
      >
        {/* Превью */}
        {lecture.preview && (
          <Image
            src={lecture.preview}
            alt={lecture.title}
            width="100%"
            aspectRatio="auto"
            objectFit="cover"
            loading="lazy"
          />
        )}

        {/* Контент */}
        <Box p={3}>
          <Text
            fontWeight="bold"
            fontSize="md"
            lineClamp={2}
            mb={2}
            color={{ base: "gray.900", _dark: "gray.100" }}
          >
            {lecture.title}
          </Text>

          <Text fontSize="xs" color="gray.500" mb={2}>
            {lecture.authorName} • {lecture.authorUsername}
          </Text>

          <Wrap>
            <WrapItem>
              <Badge
                variant="subtle"
                colorPalette="blue"
                fontSize="2xs"
                px={2}
                py={0.5}
              >
                <TbFile size={"16px"} /> {lecture.filesCount}
              </Badge>
            </WrapItem>
            <WrapItem>
              <Badge
                variant="subtle"
                colorPalette="purple"
                fontSize="2xs"
                px={2}
                py={0.5}
              >
                <TbBook2 size={"16px"} /> {lecture.postsCount}
              </Badge>
            </WrapItem>
          </Wrap>

          {/* Теги (макс 3, чтобы не растягивать карточку) */}
          {lecture.tags.length > 0 && (
            <Wrap mt={2}>
              {lecture.tags.slice(0, 3).map((tag) => (
                <WrapItem key={tag}>
                  <Badge
                    variant="subtle"
                    backgroundColor={"cyan.500"}
                    color={"white"}
                    fontSize="2xs"
                    borderRadius="full"
                  >
                    {tag}
                  </Badge>
                </WrapItem>
              ))}
            </Wrap>
          )}
        </Box>
      </Box>
    </Link>
  );
}
