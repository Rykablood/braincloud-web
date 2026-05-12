import type { ICreateLecture } from "@/types/createLecture.interface";
import api from "./axios";

export async function createLecture(data: ICreateLecture) {
  const { data: res } = await api.post(
    `${import.meta.env.VITE_SERVER_URL}/lectures`,
    data,
  );
  return res;
}
