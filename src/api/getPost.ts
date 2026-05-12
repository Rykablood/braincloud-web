import api from "./axios";

export async function getPostById(id: string) {
  const { data } = await api.get(
    `${import.meta.env.VITE_SERVER_URL}/posts/${id}`,
  );
  return data;
}
