import type { IFindPost } from "@/types/createLecture.interface";
import api from "./axios";

export async function getPostByContent(content: string) {
  const data = api.get<IFindPost[]>(
    `${import.meta.env.VITE_SERVER_URL}/posts/find?content=${content}`,
  );
  return data;
}
