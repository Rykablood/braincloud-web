import type { IFindPost } from "@/types/createLecture.interface";
import { Badge, Text, VStack, Wrap, WrapItem } from "@chakra-ui/react";
import type React from "react";

interface PostProps extends React.ComponentProps<typeof VStack> {
  post: IFindPost;
  isSelected?: boolean;
}

export default function Post({ post, isSelected, ...rest }: PostProps) {
  return (
    <VStack
      {...rest}
      _hover={{
        shadow: "sm",
      }}
      transition="all 0.2s"
      cursor={"pointer"}
      backgroundColor={
        isSelected
          ? { base: "orange.100", _dark: "orange.600" }
          : { base: "gray.200", _dark: "gray.800" }
      }
      w={"100%"}
      alignItems={"start"}
      p={4}
      borderRadius={"xl"}
    >
      <Text fontWeight={"bold"}>{post.title}</Text>
      <Text fontSize={"10px"}>
        Автор: {post.authorName} | {post.authorUsername}
      </Text>
      <Wrap gap={2}>
        {post.tags?.map((tag, index) => (
          <WrapItem key={`${tag}-${index}`}>
            <Badge
              variant="subtle"
              backgroundColor={"cyan.500"}
              color={"white"}
              fontSize="xs"
              px={2}
              py={1}
            >
              {tag}
            </Badge>
          </WrapItem>
        ))}
      </Wrap>
    </VStack>
  );
}
