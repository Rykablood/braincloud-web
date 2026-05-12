import type { ISearchResults } from "@/types/search.interface";
import api from "./axios";

export async function findSearch(content: string): Promise<ISearchResults> {
  const [postsRes, lecturesRes] = await Promise.all([
    api.get(
      `${import.meta.env.VITE_SERVER_URL}/posts/find?content=${encodeURIComponent(content)}`,
    ),
    api.get(
      `${import.meta.env.VITE_SERVER_URL}/lectures/find?content=${encodeURIComponent(content)}`,
    ),
  ]);

  return {
    posts: postsRes.data,
    lectures: lecturesRes.data,
  };
}
