import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FileText, Heart } from 'lucide-react-native';

interface EmptyStateProps {
  type: 'posts' | 'saved';
}

export default function EmptyState({ type }: EmptyStateProps) {
  const isPostsEmpty = type === 'posts';
  
  return (
    <View style={styles.container}>
      {isPostsEmpty ? (
        <FileText color="#9CA3AF" size={64} />
      ) : (
        <Heart color="#9CA3AF" size={64} />
      )}
      <Text style={styles.title}>
        {isPostsEmpty ? 'No posts available' : 'No saved posts yet'}
      </Text>
      <Text style={styles.subtitle}>
        {isPostsEmpty 
          ? 'Pull down to refresh and fetch new posts' 
          : 'Swipe right on posts to save them here'
        }
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    padding: 32,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 20,
  },
});