import type { Role } from "./profile.interface";

export interface ISearchUser {
  id: string;
  name: string;
  username: string;
  email?: string;
  role: Role;
  createdAt: string;
  postsCount: number;
  lecturesCount: number;
}

export interface ISearchUsersResponse {
  users: ISearchUser[];
  total: number;
}
