import { Box, Grid, Skeleton } from "@chakra-ui/react";

export function LoadingSkeleton() {
  return (
    <Box w="100%" py={4}>
      <Skeleton height="32px" width="180px" mb={4} borderRadius="md" />
      <Grid
        templateColumns={{
          base: "1fr",
          md: "repeat(2, 1fr)",
          xl: "repeat(3, 1fr)",
        }}
        gap={4}
        mb={8}
      >
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={`sk-post-${i}`} height="160px" borderRadius="xl" />
        ))}
      </Grid>

      <Skeleton height="32px" width="200px" mb={4} borderRadius="md" />
      <Grid
        templateColumns={{
          base: "1fr",
          md: "repeat(2, 1fr)",
          xl: "repeat(3, 1fr)",
        }}
        gap={4}
      >
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={`sk-lec-${i}`} height="160px" borderRadius="xl" />
        ))}
      </Grid>
    </Box>
  );
}
