export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export interface PostState {
  allPosts: Post[];
  savedPosts: Post[];
  deletedPostIds: Set<number>;
}