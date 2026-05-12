import api from "@/api/axios";
import type { ISearchUsersResponse } from "@/types/searchUsers.interface";

export async function searchUsers(
  query: string,
  skip: number = 0,
  take: number = 20,
): Promise<ISearchUsersResponse> {
  const { data } = await api.get(`/users/search`, {
    params: {
      content: query,
      skip,
      take,
    },
  });

  return data;
}
