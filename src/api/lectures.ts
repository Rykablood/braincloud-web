import api from "@/api/axios";
import type { ISearchLecture } from "@/types/search.interface";

export async function getLatestLectures(
  skip: number = 0,
  take: number = 25,
): Promise<ISearchLecture[]> {
  const { data } = await api.get(`/lectures/latest`, {
    params: { skip, take },
  });
  return data;
}
