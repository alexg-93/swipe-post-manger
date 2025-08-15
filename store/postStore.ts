import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Post } from '@/types/Post';

interface PostStore {
  allPosts: Post[];
  savedPosts: Post[];
  deletedPostIds: Set<number>;
  loading: boolean;
  error: string | null;

  // Actions
  setPosts: (posts: Post[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  deletePost: (postId: number) => void;
  savePost: (post: Post) => void;
  unsavePost: (postId: number) => void;
  isPostSaved: (postId: number) => boolean;
  getVisiblePosts: () => Post[];
  clearError: () => void;
}

export const usePostStore = create<PostStore>()(
  persist(
    (set, get) => ({
      allPosts: [],
      savedPosts: [],
      deletedPostIds: new Set(),
      loading: false,
      error: null,

      /**
       * Sets the array of all posts.
       * @param posts The array of Post objects.
       */
      setPosts: (posts) => set({ allPosts: posts }),

      /**
       * Sets the loading state.
       * @param loading Boolean indicating if data is currently loading.
       */
      setLoading: (loading) => set({ loading }),

      /**
       * Sets the error message.
       * @param error The error message string, or null if no error.
       */
      setError: (error) => set({ error }),

      /**
       * Marks a post as deleted by adding its ID to `deletedPostIds` and removes it from `savedPosts`.
       * @param postId The ID of the post to delete.
       */
      deletePost: (postId) =>
        set((state) => ({
          deletedPostIds: new Set([...state.deletedPostIds, postId]),
          savedPosts: state.savedPosts.filter((post) => post.id !== postId),
        })),

      /**
       * Adds a post to the `savedPosts` list if it's not already present.
       * @param post The post object to save.
       */
      savePost: (post) =>
        set((state) => {
          const isAlreadySaved = state.savedPosts.some(
            (savedPost) => savedPost.id === post.id,
          );
          if (isAlreadySaved) return state;

          return {
            savedPosts: [...state.savedPosts, post],
          };
        }),

      /**
       * Removes a post from the `savedPosts` list.
       * @param postId The ID of the post to unsave.
       */
      unsavePost: (postId) =>
        set((state) => ({
          savedPosts: state.savedPosts.filter((post) => post.id !== postId),
        })),

      /**
       * Checks if a post is currently in the `savedPosts` list.
       * @param postId The ID of the post to check.
       * @returns True if the post is saved, false otherwise.
       */
      isPostSaved: (postId) => {
        const state = get();
        return state.savedPosts.some((post) => post.id === postId);
      },

      /**
       * @returns An array of Post objects that are currently visible (not marked as deleted).
       */
      getVisiblePosts: () => {
        const state = get();
        return state.allPosts.filter(
          (post) => !state.deletedPostIds.has(post.id),
        );
      },

      /**
       * Clears any current error message by setting the `error` state to null.
       */
      clearError: () => set({ error: null }),
    }),
    {
      /**
       * Configuration for persisting the Zustand store.
       */
      name: 'post-storage', // Unique name for the storage key
      storage: createJSONStorage(() => AsyncStorage), // Storage mechanism (AsyncStorage for React Native)
      /**
       * Defines which parts of the store state should be persisted.
       * `deletedPostIds` is converted to an array for JSON serialization.
       */
      partialize: (state) => ({
        savedPosts: state.savedPosts,
        deletedPostIds: Array.from(state.deletedPostIds),
      }),
      /**
       * Callback executed after rehydration from storage.
       * Converts `deletedPostIds` back into a Set object from its array representation.
       */
      onRehydrateStorage: () => (state) => {
        if (state && Array.isArray(state.deletedPostIds)) {
          state.deletedPostIds = new Set(state.deletedPostIds);
        }
      },
    },
  ),
);
