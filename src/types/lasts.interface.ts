export interface ILastPosts {
  id: string;
  title: string;
  author: {
    name: string;
    username: string;
  };
  filesCount: number;
  tags: string[];
}

export interface ILastLectures {
  id: string;
  title: string;
  preview: string;
  author: {
    name: string;
    username: string;
  };
  filesCount: number;
  postsCount: number;
  tags: string[];
}
