import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { usePosts } from '@/hooks/usePosts';
import { Post } from '@/types/Post';
import EmptyState from '@/components/EmptyState';
import { Trash2 } from 'lucide-react-native';

export default function SavedScreen() {
  const { savedPosts, unsavePost } = usePosts();

  const renderSavedPost = ({ item }: { item: Post }) => (
    <View style={styles.card}>
      <View style={styles.headerCard}>
        <Text style={styles.userId}>User {item.userId}</Text>
        <TouchableOpacity
          style={styles.unsaveButton}
          onPress={() => unsavePost(item.id)}
        >
          <Trash2 color="#EF4444" size={16} />
        </TouchableOpacity>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.body} numberOfLines={3}>
          {item.body}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {savedPosts.length === 0 ? (
        <EmptyState type="saved" />
      ) : (
        <FlatList
          data={savedPosts}
          renderItem={renderSavedPost}
          keyExtractor={(item) => `saved-${item.id}`}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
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
  listContent: {
    paddingVertical: 8,
    paddingBottom: Platform.OS === 'ios' ? 100 : 80,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardContent: {
    gap: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    lineHeight: 24,
  },
  body: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  headerCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  userId: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  unsaveButton: {
    backgroundColor: '#FFB4B4',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 10,
  },
});
