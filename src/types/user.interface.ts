import type { Role } from "./profile.interface";

export interface IUserData {
  id: string;
  name: string;
  username: string;
  email: string;
  role: Role;
  createdAt: string; // ISO 8601
  updatedAt: string;
  postsCount: number;
  lecturesCount: number;
}

export interface IUserPost {
  id: string;
  title: string;
  authorName: string;
  authorUsername: string;
  filesCount: number;
  tags: string[];
  createdAt: string; // ISO 8601
}

export interface IUserLecture {
  id: string;
  title: string;
  preview: string; // URL обложки
  authorName: string;
  authorUsername: string;
  filesCount: number;
  postsCount: number;
  tags: string[];
  createdAt: string; // ISO 8601
}

export interface IUserPostsResponse {
  posts: IUserPost[];
  total: number;
}

export interface IUserLecturesResponse {
  lectures: IUserLecture[];
  total: number;
}
