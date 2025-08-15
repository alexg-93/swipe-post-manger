import { Post } from '@/types/Post';

const BASE_URL = 'https://jsonplaceholder.typicode.com';
/**
 * The function fetches posts from a specified URL and returns them as an array of Post objects.
 * @returns The `fetchPosts` function is returning an array of `Post` objects.
 */

export const fetchPosts = async (): Promise<Post[]> => {
  try {
    const response = await fetch(`${BASE_URL}/posts`);
 
    if (!response.ok) {
      throw new Error(`Failed to fetch posts: ${response.status} ${response.statusText}`);
    }
    
    const posts: Post[] = await response.json();
    return posts;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('An unknown error occurred while fetching posts');
  }
};