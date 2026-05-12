export type PostStatus = "PREVIEW" | "REJECTED" | "APPROVED";
export interface IProfilePosts {
  id: string;
  status: PostStatus;
  text: string;
  title: string;
  userId: string;
  files?: IFileWrapper[];
  tags?: string[];
  filesIds?: string[];
}

export interface IFileWrapper {
  file: IFileData;
}

export interface IFileData {
  id: string;
  originalName: string;
  mimeType: string;
  url: string;
}

export const POST_LABELS: Record<PostStatus, string> = {
  PREVIEW: "На рассмотрении",
  REJECTED: "Не одобренно",
  APPROVED: "Опубликованно",
};

export const POST_COLORS: Record<PostStatus, string> = {
  PREVIEW: "orange.500",
  REJECTED: "red.500",
  APPROVED: "teal.500",
};

export interface IPost {
  id: string;
  title: string;
  text: string;
  status?: PostStatus;
  userId?: string;
  files?: IFileWrapper[];
  tags?: string[];
  filesIds?: string[];

  user: {
    id: string;
    name: string;
    username: string;
  };
}
