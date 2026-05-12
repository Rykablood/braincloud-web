import type { ILastLectures, ILastPosts } from "@/types/lasts.interface";
import api from "./axios";

export async function getLast() {
  const lastPosts = await api.get<ILastPosts[]>(
    `${import.meta.env.VITE_SERVER_URL}/posts/last`,
  );
  const lastLectures = await api.get<ILastLectures[]>(
    `${import.meta.env.VITE_SERVER_URL}/lectures/last`,
  );

  return {
    posts: lastPosts,
    lectures: lastLectures,
  };
}
