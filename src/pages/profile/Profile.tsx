import { getProfile } from "@/api/getProfile.api";
import { Spinner, Tabs, Text, VStack } from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import {
  LuBookOpenText,
  LuClipboardList,
  LuFile,
  LuSettings2,
  LuUser,
} from "react-icons/lu";
import FilesBlock from "./components/FilesBlock";
import LecturesBlock from "./components/LecturesBlock";
import PostsBlock from "./components/PostsBlock";
import ProfileBlock from "./components/ProfileBlock";
import SettingsBlock from "./components/SettingsBlock";

export default function Profile() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
    staleTime: 5 * 60 * 1000,
    refetchInterval: 5 * 60 * 1000,
    refetchIntervalInBackground: true,
    refetchOnReconnect: true,
    refetchOnWindowFocus: true,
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
            {data.name}
          </Tabs.Trigger>
          <Tabs.Trigger value="posts">
            <LuClipboardList />
            Посты
          </Tabs.Trigger>
          <Tabs.Trigger value="lectures">
            <LuBookOpenText />
            Лекции
          </Tabs.Trigger>
          <Tabs.Trigger value="files">
            <LuFile />
            Файлы
          </Tabs.Trigger>
          <Tabs.Trigger value="settings">
            <LuSettings2 />
            Настройки
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="profile">
          <ProfileBlock profile={data} />
        </Tabs.Content>
        <Tabs.Content value="posts">
          <PostsBlock />
        </Tabs.Content>
        <Tabs.Content value="lectures">
          <LecturesBlock />
        </Tabs.Content>
        <Tabs.Content value="files">
          <FilesBlock />
        </Tabs.Content>
        <Tabs.Content value="settings">
          <SettingsBlock profile={data} />
        </Tabs.Content>
      </Tabs.Root>
    </VStack>
  );
}
