import React from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, Platform } from 'react-native';
import { usePosts } from '@/hooks/usePosts';
import PostCard from '@/components/PostCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';
import EmptyState from '@/components/EmptyState';
import { Post } from '@/types/Post';

export default function HomeScreen() {
  const {
    allPosts,
    loading,
    error,
    deletePost,
    savePost,
    isPostSaved,
    refreshPosts,
  } = usePosts();

  if (loading && allPosts.length === 0) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={refreshPosts} />;
  }

  const renderPost = ({ item }: { item: Post }) => (
    <PostCard
      post={item}
      onDelete={deletePost}
      onSave={savePost}
      isSaved={isPostSaved(item.id)}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerSubtitle}>
          {'Swipe left to delete • Swipe right to save'}
        </Text>
      </View>

      {allPosts.length === 0 ? (
        <EmptyState type="posts" />
      ) : (
        <FlatList
          data={allPosts}
          renderItem={renderPost}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          scrollEnabled={!loading}
          refreshControl={
            <RefreshControl
              refreshing={loading}
              onRefresh={refreshPosts}
              tintColor="#3B82F6"
              colors={['#3B82F6']}
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
   
    borderBottomColor: '#E5E7EB',
    justifyContent:'center',
    alignItems:'center',
    marginTop:10
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  listContent: {
    paddingVertical: 8,
    paddingBottom: Platform.OS === 'ios' ? 100 : 80,
  },
});