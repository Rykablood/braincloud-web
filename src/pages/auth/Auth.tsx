import { authApi } from "@/api/auth.api";
import { toaster } from "@/components/ui/toaster";
import { useAuthStore } from "@/store/auth.store";
import type { AuthFormValues } from "@/types/auth.interface";
import {
  Box,
  Button,
  Heading,
  HStack,
  Input,
  Text,
  VStack,
} from "@chakra-ui/react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router";
export default function Auth() {
  const [isReg, setIsReg] = useState<boolean>(false);

  const { register, handleSubmit, formState } = useForm<AuthFormValues>({
    mode: "onChange",
  });

  const emailError = formState.errors["email"]?.message;
  const nameError = formState.errors["name"]?.message;
  const passwordError = formState.errors["password"]?.message;

  const { setAccessToken } = useAuthStore();
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationKey: ["auth"],
    mutationFn: async (data: AuthFormValues) =>
      await authApi(data, isReg ? "register" : "login"),
    onError: (error: AxiosError) => {
      toaster.create({
        title: "Ошибка входа!",
        type: "error",
        // @ts-ignore
        description: `Ошибка ${error.status}. ${error.response?.data?.message}`,
        closable: true,
      });
    },
    onSuccess: (data) => {
      setAccessToken(data.accessToken);
      navigate("/profile");
    },
  });

  const onSubmit: SubmitHandler<AuthFormValues> = (data) => {
    mutate(data);
  };

  return (
    <VStack
      h={"100vh"}
      alignItems="center"
      justifyContent="center"
      backgroundSize={"cover"}
      backgroundImage={'url("/auth_bg.png")'}
      animation={"fade-in 600ms ease-out"}
    >
      <HStack
        backgroundColor={"orange.300"}
        padding={"10px 20px"}
        borderRadius={"10px"}
        as="form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <VStack>
          {isReg && (
            <Input
              backgroundColor={"blackAlpha"}
              placeholder="Имя"
              type="text"
              variant={"subtle"}
              {...register("name", {
                required: true,
                pattern: {
                  value: /^[^@"'\/|\\!@#$%^&*()+=?.,><~`]{4,32}$/,
                  message: "Не верный формат имени",
                },
                minLength: 4,
                maxLength: 32,
              })}
            />
          )}
          {nameError && isReg ? (
            <Text textAlign="left" w="100%" fontSize="12px">
              {nameError}
            </Text>
          ) : (
            ""
          )}
          <Input
            backgroundColor={"blackAlpha"}
            placeholder="Эл-почта"
            type="email"
            variant={"subtle"}
            {...register("email", {
              required: true,
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                message: "Неверный формат почты",
              },
            })}
          />
          {emailError ? (
            <Text textAlign="left" w="100%" fontSize="12px">
              {emailError}
            </Text>
          ) : (
            ""
          )}
          <Input
            backgroundColor={"blackAlpha"}
            placeholder="Пароль"
            type="password"
            variant={"subtle"}
            {...register("password", {
              required: true,
              pattern: {
                value: /^.{6,127}$/,
                message: "Длина пароля от 6 символов",
              },
            })}
          />
          {passwordError ? (
            <Text textAlign="left" w="100%" fontSize="12px">
              {passwordError}
            </Text>
          ) : (
            ""
          )}
          <Button
            type="submit"
            w={"100%"}
            loading={isPending}
            disabled={isPending}
          >
            Далее
          </Button>
          <Box
            onClick={() => setIsReg(!isReg)}
            cursor="pointer"
            color={"black"}
          >
            <Text>{isReg ? "Войти в аккаунт?" : "Создать аккаунт?"}</Text>
          </Box>
        </VStack>
        <VStack
          p={"10px"}
          alignItems={"center"}
          h={"100%"}
          marginLeft={"10px"}
          borderLeft={"3px #ffffffcc solid"}
        >
          <Heading color={"black"}>{isReg ? "Регистрация" : "Вход"}</Heading>
          <Box>
            <DotLottieReact src="/Book_loading.lottie" loop autoplay />
          </Box>
        </VStack>
      </HStack>
    </VStack>
  );
}
