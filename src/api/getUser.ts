import type {
  IUserData,
  IUserLecture,
  IUserPost,
} from "@/types/user.interface";
import api from "./axios";

export async function getUser(id: string) {
  const userData = await api.get<IUserData>(`/users/${id}`);
  const postsUser = await api.get<IUserPost[]>(`/users/${id}/posts`);
  const lecturesUser = await api.get<IUserLecture[]>(`/users/${id}/lectures`);

  return {
    userData,
    postsUser,
    lecturesUser,
  };
}
