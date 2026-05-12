import api from "@/api/axios";
import { toaster } from "@/components/ui/toaster";
import type { FileUploadFileChangeDetails } from "@chakra-ui/react";
import { useState } from "react";

export function usePreviewUpload() {
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);

  const handlePreviewUpload = async (details: FileUploadFileChangeDetails) => {
    const file = details.acceptedFiles[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toaster.create({
        title: "Неверный формат",
        description: "Превью должно быть изображением (JPG, PNG, WebP)",
        type: "error",
      });
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const { data } = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setPreviewUrl(data.url);
      toaster.create({
        title: "Превью загружено",
        description: "Изображение успешно загружено",
        type: "success",
      });
    } catch (error) {
      toaster.create({
        title: "Ошибка загрузки превью!",
        description: `Не удалось загрузить превью. ${file.name}`,
        type: "error",
      });
      console.error("Ошибка загрузки превью:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const clearPreview = () => {
    setPreviewUrl("");
    toaster.create({
      title: "Превью удалено",
      type: "info",
    });
  };

  const setPreview = (url: string) => {
    setPreviewUrl(url);
  };

  return {
    previewUrl, // URL загруженного превью
    isUploading, // Статус загрузки
    handlePreviewUpload, // Функция для onFileChange
    clearPreview, // Очистка превью
    setPreview, // Установка превью вручную
    hasPreview: !!previewUrl, // Удобный геттер
  };
}
