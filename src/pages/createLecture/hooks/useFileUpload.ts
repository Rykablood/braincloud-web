// hooks/useFileUpload.ts
import api from "@/api/axios";
import { toaster } from "@/components/ui/toaster";
import type { FileUploadFileChangeDetails } from "@chakra-ui/react";
import { useRef, useState } from "react";

export function useFileUpload() {
  const [fileIds, setFileIds] = useState<string[]>([]);
  const fileMapRef = useRef<Map<string, string>>(new Map());

  const getFileKey = (file: File): string =>
    `${file.name}-${file.size}-${file.lastModified}`;

  const uploadSingleFile = async (file: File): Promise<string | null> => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const { data } = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      fileMapRef.current.set(getFileKey(file), data.id);
      toaster.create({
        title: "Файл загружён!",
        type: "success",
        closable: true,
      });
      return data.id;
    } catch (error) {
      toaster.create({
        title: "Ошибка загрузки файла!",
        description: `Не удалось загрузить ${file.name}.`,
        type: "error",
      });
      console.error(`Ошибка загрузки ${file.name}:`, error);
      return null;
    }
  };

  const handleFileChange = async (details: FileUploadFileChangeDetails) => {
    const acceptedFiles = details.acceptedFiles;

    const newFiles = acceptedFiles.filter(
      (f) => !fileMapRef.current.has(getFileKey(f)),
    );

    if (newFiles.length > 0) {
      const uploadPromises = newFiles.map(uploadSingleFile);
      const newIds = await Promise.all(uploadPromises);
      setFileIds((prev) => [
        ...prev,
        ...newIds.filter((id): id is string => id !== null),
      ]);
    }

    const currentKeys = new Set(acceptedFiles.map(getFileKey));
    const syncedIds: string[] = [];

    fileMapRef.current.forEach((id, key) => {
      if (currentKeys.has(key)) {
        syncedIds.push(id);
      } else {
        fileMapRef.current.delete(key);
      }
    });

    setFileIds(syncedIds);
  };

  const clearFiles = () => {
    fileMapRef.current.clear();
    setFileIds([]);
  };

  return {
    fileIds,
    handleFileChange,
    clearFiles,
    getFileCount: () => fileIds.length,
  };
}
