import type { ILastLectures, ILastPosts } from "@/types/lasts.interface";
import {
  Badge,
  Box,
  Flex,
  Image,
  Link,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import { TbBook2, TbFiles } from "react-icons/tb";

export function ContentCard({
  type,
  data,
}: {
  type: "post" | "lecture";
  data: ILastPosts | ILastLectures;
}) {
  const href = type === "post" ? `/post/${data.id}` : `/lecture/${data.id}`;
  return (
    <Link
      href={href}
      textDecoration="none"
      borderRadius="xl"
      borderWidth="1px"
      borderColor={{ base: "gray.200", _dark: "gray.700" }}
      backgroundColor={{ base: "white", _dark: "gray.800" }}
      transition="all 0.2s"
      cursor="pointer"
      _hover={{
        shadow: "md",
        borderColor: type === "post" ? "orange.300" : "cyan.300",
        transform: "translateY(-2px)",
      }}
    >
      <Box p={4} height="100%">
        {/* Превью */}
        {
          // @ts-ignore
          data?.preview && (
            <Image
              // @ts-ignore
              src={data?.preview}
              alt={data.title}
              borderRadius="md"
              mb={3}
              aspectRatio="16/9"
              objectFit="cover"
              width="100%"
              loading="lazy"
            />
          )
        }
        {/* Заголовок */}
        <Text
          fontWeight="bold"
          fontSize="lg"
          lineClamp={2}
          mb={2}
          color={{ base: "gray.900", _dark: "gray.100" }}
        >
          {data.title}
        </Text>

        {/* Автор */}
        <Text fontSize="sm" color="gray.500" mb={3}>
          {data.author.name}{" "}
          <Text as="span" color="gray.400">
            ({data.author.username})
          </Text>
        </Text>

        {/* Статистика */}
        <Flex gap={3} mb={3} fontSize="xs" color="gray.500">
          <Text display={"flex"} flexDirection={"row"}>
            <TbFiles size={"16px"} /> Файлов: {data.filesCount}
          </Text>
          {"postsCount" in data && (
            <Text display={"flex"} flexDirection={"row"}>
              <TbBook2 size={"16px"} /> Постов: {data.postsCount}
            </Text>
          )}
        </Flex>

        {/* Теги */}
        {data.tags.length > 0 && (
          <Wrap>
            {data.tags.slice(0, 4).map((tag) => (
              <WrapItem key={tag}>
                <Badge
                  variant="subtle"
                  backgroundColor={type === "post" ? "orange.500" : "cyan.500"}
                  color="white"
                  fontSize="10px"
                  borderRadius="full"
                  px={2}
                  py={0.5}
                >
                  {tag}
                </Badge>
              </WrapItem>
            ))}
            {data.tags.length > 4 && (
              <WrapItem>
                <Text fontSize="10px" color="gray.400">
                  +{data.tags.length - 4}
                </Text>
              </WrapItem>
            )}
          </Wrap>
        )}
      </Box>
    </Link>
  );
}
