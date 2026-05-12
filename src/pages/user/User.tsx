import { getUser } from "@/api/getUser";
import { Spinner, Tabs, Text, VStack } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import { LuBookOpenText, LuClipboardList, LuUser } from "react-icons/lu";
import { useParams } from "react-router";
import ProfileBlock from "../profile/components/ProfileBlock";
import LecturesBlock from "./components/LecturesBlock";
import PostsBlock from "./components/PostsBlock";

export default function User() {
  const { id } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: [`${id}`],
    queryFn: async () => await getUser(id!),
    staleTime: 3 * 60 * 1000,
    refetchInterval: 3 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <VStack h="50vh" justify="center">
        <Spinner size="xl" />
        <Text mt={2}>Загрузка профиля...</Text>
      </VStack>
    );
  }

  if (isError || !data) {
    return (
      <VStack h="50vh" justify="center">
        <Text color="red.500" fontWeight="medium">
          Не удалось загрузить профиль. Попробуйте позже.
        </Text>
      </VStack>
    );
  }
  return (
    <VStack animation="fade-in 500ms ease-out">
      <Tabs.Root defaultValue="members" w={"100%"}>
        <Tabs.List>
          <Tabs.Trigger value="profile">
            <LuUser />
            {data.userData.data.name}
          </Tabs.Trigger>
          <Tabs.Trigger value="posts">
            <LuClipboardList />
            Посты
          </Tabs.Trigger>
          <Tabs.Trigger value="lectures">
            <LuBookOpenText />
            Лекции
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="profile">
          <ProfileBlock profile={data.userData.data} />
        </Tabs.Content>
        <Tabs.Content value="posts">
          <PostsBlock posts={data.postsUser.data} />
        </Tabs.Content>
        <Tabs.Content value="lectures">
          <LecturesBlock lectures={data.lecturesUser.data} />
        </Tabs.Content>
      </Tabs.Root>
    </VStack>
  );
}
