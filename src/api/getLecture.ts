import api from "./axios";

export async function getLectureById(id: string) {
  const { data } = await api.get(
    `${import.meta.env.VITE_SERVER_URL}/lectures/${id}`,
  );
  return data;
}
