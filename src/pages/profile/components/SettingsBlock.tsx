import { updateProfile } from "@/api/updateProfile";
import { toaster } from "@/components/ui/toaster";
import type { IProfileUpdate } from "@/types/profile.interface";
import {
  Box,
  Button,
  createListCollection,
  Input,
  InputGroup,
  Portal,
  Select,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm, type SubmitHandler } from "react-hook-form";
import { MdOutlineAlternateEmail } from "react-icons/md";

interface ISettingsProps {
  profile: {
    name: string;
    username: string;
    role: string;
  };
}

interface SettingsFormValues {
  name?: string;
  username?: string;
  role?: "USER" | "TEAСHER";
}

const USERNAME_PATTERN = /^[A-Za-z0-9_.\-]+$/;

export default function SettingsBlock({ profile }: ISettingsProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SettingsFormValues>({
    mode: "onChange",
    defaultValues: {
      name: profile.name,
      username: profile.username.replace(/^@/, ""),
      role: profile.role as "USER" | "TEAСHER",
    },
  });

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationKey: ["profile-update"],
    mutationFn: async (newData: IProfileUpdate) => updateProfile(newData),
    onSuccess: () => {
      toaster.create({
        title: "Данные обновленны!",
        type: "success",
        // @ts-ignore
        description: "Обновление данных прошло успешно!",
        closable: true,
      });
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
    onError: (error: AxiosError) => {
      toaster.create({
        title: "Ошибка!",
        type: "error",
        // @ts-ignore
        description: `Ошибка ${error.status}. ${error.response?.data?.message}`,
        closable: true,
      });
    },
  });

  const onSubmit: SubmitHandler<SettingsFormValues> = (data) => {
    const payload = Object.fromEntries(
      Object.entries(data).filter(([key, value]) => {
        const original = profile[key as keyof typeof profile];
        return value && value !== original;
      }),
    );

    if (Object.keys(payload).length === 0) return;

    mutate(payload as IProfileUpdate);
  };

  const roles = createListCollection({
    items: [
      { label: "Пользователь", value: "USER" },
      { label: "Учитель", value: "TEAСHER" },
    ],
  });

  const nameError = errors.name?.message;
  const usernameError = errors.username?.message;
  const roleError = errors.role?.message;

  return (
    <VStack
      alignItems="stretch"
      gap={4}
      onSubmit={handleSubmit(onSubmit)}
      animation="fade-in 500ms ease-out"
    >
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
        display="flex"
        flexDirection="column"
        w="100%"
      >
        <Text marginBottom={2}>Ваше имя:</Text>
        <Input
          placeholder="Новое имя"
          variant="subtle"
          {...register("name", {
            minLength: { value: 2, message: "Минимум 2 символа" },
            maxLength: { value: 64, message: "Максимум 64 символа" },
          })}
        />
        {nameError && (
          <Text textAlign="left" w="100%" fontSize="12px" color="red.500">
            {nameError}
          </Text>
        )}
      </Box>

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
        display="flex"
        flexDirection="column"
        w="100%"
      >
        <Text marginBottom={2}>Ваше username:</Text>
        <InputGroup startElement={<MdOutlineAlternateEmail />}>
          <Input
            variant="subtle"
            placeholder="Ваш новый username (должен быть уникальным)"
            {...register("username", {
              required: "Username обязателен",
              minLength: { value: 3, message: "Минимум 3 символа" },
              maxLength: { value: 32, message: "Максимум 32 символа" },
              pattern: {
                value: USERNAME_PATTERN,
                message: "Только латиница, цифры, _, -, .",
              },
            })}
            defaultValue={profile.username.replace(/^@/, "")}
          />
        </InputGroup>
        {usernameError && (
          <Text textAlign="left" w="100%" fontSize="12px" color="red.500">
            {usernameError}
          </Text>
        )}
        <Text fontSize="12px" color="gray.500" marginTop={1}>
          Допустимые символы: A-Z, a-z, 0-9, _, -, .
        </Text>
      </Box>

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
        display="flex"
        flexDirection="column"
        w="100%"
      >
        <Select.Root
          collection={roles}
          size="sm"
          width="320px"
          variant="subtle"
          {...register("role")}
        >
          <Select.HiddenSelect />
          <Select.Label>Ваша роль:</Select.Label>
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="Выбрать роль" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content>
                {roles.items.map((role) => (
                  <Select.Item item={role} key={role.value}>
                    {role.label}
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>
        {roleError && (
          <Text textAlign="left" w="100%" fontSize="12px" color="red.500">
            {roleError}
          </Text>
        )}
      </Box>

      <Button
        variant="surface"
        mr="auto"
        type="submit"
        loading={isPending || isSubmitting}
        disabled={isPending || isSubmitting}
        onClick={handleSubmit(onSubmit)}
      >
        Сохранить изменения
      </Button>
    </VStack>
  );
}
