import { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Card, Chip, Surface, Text } from 'react-native-paper';

const highlights = ['JSONPlaceholder', 'Paper Cards', 'Live Fetch'];
const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=5';

export default function HomeScreen() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState('');

  const loadPosts = async (isRefreshing = false) => {
    if (isRefreshing) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      setError('');
      const response = await fetch(POSTS_URL);

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      setPosts(data);
    } catch (fetchError) {
      setError(fetchError.message || 'Unable to load posts right now.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator animating size="large" color="#0f766e" />
        <Text style={styles.loadingText}>Loading sample posts from JSONPlaceholder...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => loadPosts(true)} tintColor="#0f766e" />
      }
    >
      <Surface style={styles.hero} elevation={2}>
        <Text variant="headlineSmall" style={styles.heroTitle}>
          Home Dashboard
        </Text>
        <Text style={styles.heroSubtitle}>
          This data is coming from JSONPlaceholder so the home tab has real mock content.
        </Text>
        <View style={styles.chips}>
          {highlights.map((item) => (
            <Chip key={item} style={styles.chip}>
              {item}
            </Chip>
          ))}
        </View>
      </Surface>

      {error ? (
        <Card style={styles.card}>
          <Card.Title title="Unable to load posts" subtitle="Check your network connection and try again." />
          <Card.Content>
            <Text>{error}</Text>
          </Card.Content>
          <Card.Actions>
            <Button onPress={() => loadPosts()}>Retry</Button>
          </Card.Actions>
        </Card>
      ) : (
        posts.map((post) => (
          <Card key={post.id} style={styles.card}>
            <Card.Title
              title={`Post #${post.id}`}
              subtitle={`User ${post.userId}`}
              titleNumberOfLines={1}
            />
            <Card.Content>
              <Text variant="titleMedium" style={styles.postTitle}>
                {post.title}
              </Text>
              <Text style={styles.postBody}>{post.body}</Text>
            </Card.Content>
          </Card>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: '#f6f7fb',
    padding: 24,
  },
  loadingText: {
    color: '#667085',
  },
  content: {
    padding: 16,
    backgroundColor: '#f6f7fb',
  },
  hero: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    backgroundColor: '#ffffff',
  },
  heroTitle: {
    color: '#172033',
    fontWeight: '700',
  },
  heroSubtitle: {
    marginTop: 6,
    color: '#667085',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
    gap: 8,
  },
  chip: {
    backgroundColor: '#e8f3f2',
  },
  card: {
    marginBottom: 16,
    backgroundColor: '#ffffff',
  },
  postTitle: {
    marginBottom: 8,
    color: '#172033',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  postBody: {
    color: '#667085',
    lineHeight: 20,
  },
});
