export type Role = "ADMIN" | "USER" | "TEAСHER" | "DEVELOPER";

export interface IProfileData {
  name: string;
  email: string;
  role: Role;
  username: string;
  createdAt: string;
  updatedAt: string;
}

export const ROLE_LABELS: Record<Role, string> = {
  ADMIN: "Администратор",
  USER: "Пользователь",
  TEAСHER: "Учитель",
  DEVELOPER: "Разработчик",
};

export const ROLE_COLORS: Record<Role, string> = {
  ADMIN: "red.500",
  USER: "blue.500",
  TEAСHER: "orange.500",
  DEVELOPER: "cyan.500",
};

export interface IProfileUpdate {
  name?: string;
  username?: string;
  role?: "USER" | "TEAСHER";
}
