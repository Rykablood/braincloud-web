import { getAccessToken, useAuthStore } from "@/store/auth.store";
import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_SERVER_URL, // или process.env
  withCredentials: true, // важно: чтобы отправлялись куки с refreshToken
});

// Флаг, чтобы избежать множественных запросов на рефреш
let isRefreshing = false;
// Очередь запросов, которые ждут обновления токена
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (error?: unknown) => void;
}> = [];

const processQueue = (error: Error | null, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Добавляем accessToken к каждому запросу
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// Обрабатываем 401 ошибки и пытаемся рефрешнуть токен
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // Если ошибка 401 и запрос еще не повторялся
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Если уже идет процесс рефреша — ставим запрос в очередь
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;

      try {
        // Запрос на рефреш токена
        const { data } = await axios.post<{ accessToken: string }>(
          `${import.meta.env.VITE_SERVER_URL}/auth/refresh`,
          {},
          { withCredentials: true },
        );

        const newAccessToken = data.accessToken;

        // Обновляем токен в Zustand + localStorage
        useAuthStore.getState().setAccessToken(newAccessToken);

        // Обновляем заголовок для оригинального запроса
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        }

        // Обрабатываем очередь
        processQueue(null, newAccessToken);

        // Повторяем оригинальный запрос
        return api(originalRequest);
      } catch (refreshError) {
        // Если рефреш не удался — токены протухли, делаем логаут
        processQueue(refreshError as Error, null);
        useAuthStore.getState().logout();
        window.location.href = "/auth"; // жесткий редирект, чтобы сбросить состояние
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);

export default api;
