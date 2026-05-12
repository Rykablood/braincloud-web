import type { ILastLectures, ILastPosts } from "@/types/lasts.interface";
import { Box, Grid, Text } from "@chakra-ui/react";
import { LuBookOpen, LuFileText } from "react-icons/lu";
import { ContentCard } from "./ContentCard";
import { LoadingSkeleton } from "./LoadingSkeleton";
import { Section } from "./Section";

interface LastProps {
  last: {
    posts: ILastPosts[];
    lectures: ILastLectures[];
  };
  isLoading?: boolean;
}

export default function Last({ last, isLoading = false }: LastProps) {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  const hasPosts = last.posts?.length > 0;
  const hasLectures = last.lectures?.length > 0;

  if (!hasPosts && !hasLectures) {
    return (
      <Box textAlign="center" py={12} color="gray.500">
        <Text fontSize="lg" fontWeight="medium">
          Пока нет опубликованных постов или лекций
        </Text>
        <Text fontSize="sm" mt={2}>
          Загляните сюда позже!
        </Text>
      </Box>
    );
  }

  return (
    <Box w="100%" animation="fade-in 500ms ease-out">
      {hasPosts && (
        <Section title="Последние посты" icon={LuFileText} color="orange.500">
          <Grid
            templateColumns={{
              base: "1fr",
              md: "repeat(2, 1fr)",
              xl: "repeat(3, 1fr)",
            }}
            gap={4}
          >
            {last.posts.map((post, i) => (
              <ContentCard key={`post-${i}`} type="post" data={post} />
            ))}
          </Grid>
        </Section>
      )}

      {hasLectures && (
        <Section
          title="Последние лекции"
          icon={LuBookOpen}
          color="cyan.500"
          mt={hasPosts ? 8 : 0}
        >
          <Grid
            templateColumns={{
              base: "1fr",
              md: "repeat(2, 1fr)",
              xl: "repeat(3, 1fr)",
            }}
            gap={4}
          >
            {last.lectures.map((lec, i) => (
              <ContentCard key={`lec-${i}`} type="lecture" data={lec} />
            ))}
          </Grid>
        </Section>
      )}
    </Box>
  );
}
