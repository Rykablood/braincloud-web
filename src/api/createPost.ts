import type { ICreatePost } from "@/types/createPost.interface";
import api from "./axios";

export async function createPost(data: ICreatePost) {
  const { data: res } = await api.post(
    `${import.meta.env.VITE_SERVER_URL}/posts`,
    data,
  );
  return res;
}
