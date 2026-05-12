export interface ICreateLecture {
  title: string;
  text: string;
  preview: string;
  fileIds?: string[];
  postIds?: string[];
  tags?: string[];
}

export interface IFindPost {
  id: string;
  authorName: string;
  authorUsername: string;
  title: string;
  filesCount: number;
  tags?: string[];
}
