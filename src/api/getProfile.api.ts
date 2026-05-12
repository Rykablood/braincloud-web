import type { IProfileFiles } from "@/types/file.interface";
import type { IProfileLectures } from "@/types/lectures.interface";
import type { IProfilePosts } from "@/types/posts.interface";
import type { IProfileData } from "@/types/profile.interface";
import api from "./axios";

export async function getProfile() {
  const { data } = await await api.get<IProfileData>(
    `${import.meta.env.VITE_SERVER_URL}/profile`,
  );
  return data;
}
export async function getProfilePosts() {
  const { data } = await await api.get<IProfilePosts[]>(
    `${import.meta.env.VITE_SERVER_URL}/profile/posts`,
  );
  return data;
}

export async function getProfileLectures() {
  const { data } = await await api.get<IProfileLectures[]>(
    `${import.meta.env.VITE_SERVER_URL}/profile/lectures`,
  );
  return data;
}
export async function getProfileFiles() {
  const { data } = await await api.get<IProfileFiles[]>(
    `${import.meta.env.VITE_SERVER_URL}/profile/files`,
  );
  return data;
}
