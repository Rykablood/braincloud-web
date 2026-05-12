import type { IProfilePosts } from "./posts.interface";

export interface IProfileLectures extends Omit<
  IProfilePosts,
  "files" | "filesIds"
> {
  preview: string;
  postIds: string;
  filesCount: number;
  postsCount: number;
}

export interface ILectureUser {
  id: string;
  name: string;
  username: string;
}

export interface ILectureFileData {
  id: string;
  url: string;
  mimeType: string;
  originalName: string;
}

export interface ILectureFile {
  id: string;
  lectureId: string;
  fileId: string;
  sortOrder: number;
  file: ILectureFileData;
}

export interface ILecturePostData {
  id: string;
  title: string;
  text: string;
  status: "PREVIEW" | "REJECTED" | "APPROVED";
  user: ILectureUser;
}

export interface ILecturePost {
  id: string;
  lectureId: string;
  postId: string;
  sortOrder: number;
  post: ILecturePostData;
}

export interface ILecture {
  id: string;
  title: string;
  text: string;
  preview: string; // URL обложки
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601

  user: ILectureUser; // Автор лекции

  files: ILectureFile[]; // Массив файлов через junction
  posts: ILecturePost[]; // Массив постов через junction
  tags: string[]; // Массив тегов (простые строки)
}
