export interface ISearchPost {
  id: string;
  authorName: string;
  authorUsername: string;
  filesCount: number;
  title: string;
  tags: string[];
}

export interface ISearchLecture {
  id: string;
  authorName: string;
  preview: string;
  authorUsername: string;
  filesCount: number;
  postsCount: number;
  title: string;
  tags: string[];
}

export interface ISearchResults {
  posts: ISearchPost[];
  lectures: ISearchLecture[];
}
