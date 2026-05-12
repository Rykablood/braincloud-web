import { QueryClient } from "@tanstack/react-query";
import axios from "axios";

export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      mutations: {
        onError: (error: unknown) => {
          // Если ошибка 401 — можно дополнительно обработать,
          // но в основном это уже делает axios interceptor
          if (axios.isAxiosError(error) && error.response?.status === 401) {
            // Дополнительная логика при необходимости
          }
        },
      },
      queries: {
        retry: (failureCount, error) => {
          // Не retry-ить 401 ошибки
          if (axios.isAxiosError(error) && error.response?.status === 401) {
            return false;
          }
          return failureCount < 3;
        },
      },
    },
  });
