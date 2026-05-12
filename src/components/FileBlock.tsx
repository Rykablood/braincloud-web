import type { IProfileFiles } from "@/types/file.interface";
import { Box, Link, Text } from "@chakra-ui/react";
import { LuPaperclip } from "react-icons/lu";

interface FileBlockProps {
  file: IProfileFiles;
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function FileBlock({ file }: FileBlockProps) {
  return (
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
    >
      <Link
        href={file.url}
        display={"flex"}
        flexDirection={"row"}
        fontSize="xs"
        color={{ base: "blue.500", _dark: "blue.300" }}
        textDecoration="none"
        _hover={{ textDecoration: "underline" }}
      >
        <LuPaperclip size={"20px"} />
        <Text lineClamp="1">{file.originalName}</Text>
      </Link>
      <Text>Дата добавления: {formatDate(file.createdAt)}</Text>
    </Box>
  );
}
