import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  withTiming,
} from 'react-native-reanimated';
import { Trash2, Heart } from 'lucide-react-native';
import { Post } from '@/types/Post';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;

interface PostCardProps {
  post: Post;
  onDelete: (postId: number) => void;
  onSave: (post: Post) => void;
  isSaved?: boolean;
}

export default function PostCard({
  post,
  onDelete,
  onSave,
  isSaved = false,
}: PostCardProps) {
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(1);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
    })
    .onEnd((event) => {
      const shouldDelete = event.translationX < -SWIPE_THRESHOLD;
      const shouldSave = event.translationX > SWIPE_THRESHOLD && !isSaved;

      if (shouldDelete) {
        // Animate out and delete
        translateX.value = withTiming(-SCREEN_WIDTH, { duration: 300 });
        opacity.value = withTiming(0, { duration: 300 }, () => {
          runOnJS(onDelete)(post.id);
        });
      } else if (shouldSave) {
        // Save the post and animate back to center
        runOnJS(onSave)(post);
        translateX.value = withSpring(0);
      } else {
        // Spring back to center
        translateX.value = withSpring(0);
      }
    })
    .onStart(() => {
      translateX.value = 0;
    })
    .activeOffsetX([-10, 10]); // This will allow vertical scrolling

  const animatedCardStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
      opacity: opacity.value,
    };
  });

  const animatedDeleteStyle = useAnimatedStyle(() => {
    const opacity = translateX.value < -50 ? withTiming(1) : withTiming(0);
    return { opacity };
  });

  const animatedSaveStyle = useAnimatedStyle(() => {
    const opacity =
      translateX.value > 50 && !isSaved ? withTiming(1) : withTiming(0);
    return { opacity };
  });

  return (
    <View style={styles.container}>
      {/* Delete background */}
      <Animated.View
        style={[
          styles.actionBackground,
          styles.deleteBackground,
          animatedDeleteStyle,
        ]}
      >
        <Trash2 color="white" size={24} />
        <Text style={styles.actionText}>Delete</Text>
      </Animated.View>

      {/* Save background */}
      <Animated.View
        style={[
          styles.actionBackground,
          styles.saveBackground,
          animatedSaveStyle,
        ]}
      >
        <Heart color="white" size={24} />
        <Text style={styles.actionText}>Save</Text>
      </Animated.View>

      {/* Post card */}
      <GestureDetector gesture={panGesture}>
        <Animated.View style={[styles.card, animatedCardStyle]}>
          <View style={styles.cardContent}>
            <Text style={styles.title} numberOfLines={2}>
              {post.title}
            </Text>
            <Text style={styles.body} numberOfLines={3}>
              {post.body}
            </Text>
            <View style={styles.footer}>
              <Text style={styles.userId}>User {post.userId}</Text>
              {isSaved && (
                <View style={styles.savedBadge}>
                  <Heart color="white" size={16} />
                  <Text style={styles.savedText}>Saved</Text>
                </View>
              )}
            </View>
          </View>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
    position: 'relative',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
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
    gap: 12,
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
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userId: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  savedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  savedText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  actionBackground: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: SCREEN_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    gap: 4,
  },
  deleteBackground: {
    backgroundColor: '#EF4444',
    right: 0,
  },
  saveBackground: {
    backgroundColor: '#10B981',
    left: 0,
  },
  actionText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});
