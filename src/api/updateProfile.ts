import type { IProfileUpdate } from "@/types/profile.interface";
import api from "./axios";

export async function updateProfile(data: IProfileUpdate) {
  const { data: res } = await api.patch(
    `${import.meta.env.VITE_SERVER_URL}/profile`,
    data,
  );

  return res;
}
