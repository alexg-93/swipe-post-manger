import { useEffect } from 'react';
import { usePostStore } from '@/store/postStore';
import { fetchPosts as fetchPostsService } from '@/services/postService';

/**
 * Custom Hook
 */
export function usePosts() {
  const {
    allPosts,
    savedPosts,
    loading,
    error,
    setPosts,
    setLoading,
    setError,
    deletePost,
    savePost,
    unsavePost,
    isPostSaved,
    getVisiblePosts,
    clearError,
  } = usePostStore();

  useEffect(() => {
    fetchPosts();
  }, []);

  /**
   * The function fetches posts asynchronously, handling loading states, errors, and setting the
   * fetched posts.
   */
  const fetchPosts = async () => {
    try {
      setLoading(true);
      clearError();
      const posts = await fetchPostsService();
      setPosts(posts);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while fetching posts';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return {
    allPosts: getVisiblePosts(),
    savedPosts,
    loading,
    error,
    deletePost,
    savePost,
    unsavePost,
    isPostSaved,
    refreshPosts: fetchPosts,
  };
}
