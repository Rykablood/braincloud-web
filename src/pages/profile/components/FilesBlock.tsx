import { getProfileFiles } from "@/api/getProfile.api";
import FileBlock from "@/components/FileBlock";
import { Box, Spinner, Text, VStack } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";

export default function FilesBlock() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["profile-file"],
    queryFn: getProfileFiles,
    staleTime: 3 * 60 * 1000,
    refetchInterval: 3 * 60 * 1000,
    refetchIntervalInBackground: true,
    refetchOnReconnect: true,
    refetchOnWindowFocus: true,
  });
  if (isLoading) {
    return (
      <VStack h="50vh" justify="center">
        <Spinner size="xl" />
        <Text mt={2}>Загрузка файлов...</Text>
      </VStack>
    );
  }

  if (isError || !data) {
    return (
      <VStack h="50vh" justify="center">
        <Text color="red.500" fontWeight="medium">
          Не удалось данные о файлах. Попробуйте позже.
        </Text>
      </VStack>
    );
  }

  return (
    <Box
      p={6}
      borderRadius="2xl"
      position="relative"
      display={"flex"}
      flexDirection={"column"}
      animation="fade-in 500ms ease-out"
      gapY={"20px"}
    >
      {data.map((file) => (
        <FileBlock key={file.id} file={file} />
      ))}
    </Box>
  );
}
