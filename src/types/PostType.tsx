export interface PostProps {
  id?: number;
  name: string;
  imageUrl: string;
  followers: string;
  time?: string;
  title: string;
}

export type PostList = PostProps[];