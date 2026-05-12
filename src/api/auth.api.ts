// import.meta.env.VITE_SERVER_URL;

import type { AuthFormValues } from "@/types/auth.interface";
import axios from "axios";

export async function authApi(
  data: AuthFormValues,
  type: "login" | "register",
) {
  const { data: res } = await await axios.post(
    `${import.meta.env.VITE_SERVER_URL}/auth/${type}`,
    data,
  );
  return res;
}
