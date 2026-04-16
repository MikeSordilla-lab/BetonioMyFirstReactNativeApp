import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Card, Chip, Surface, Text } from 'react-native-paper';

const highlights = ['Paper UI', 'Bottom Tabs', 'Auth Context'];

export default function HomeScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timeoutId);
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator animating size="large" color="#0f766e" />
        <Text style={styles.loadingText}>Simulating a dashboard data fetch...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Surface style={styles.hero} elevation={2}>
        <Text variant="headlineSmall" style={styles.heroTitle}>
          Home Dashboard
        </Text>
        <Text style={styles.heroSubtitle}>
          This screen demonstrates cards, chips, surfaces, and a loading state.
        </Text>
        <View style={styles.chips}>
          {highlights.map((item) => (
            <Chip key={item} style={styles.chip}>
              {item}
            </Chip>
          ))}
        </View>
      </Surface>

      <Card style={styles.card}>
        <Card.Title title="Project Status" subtitle="Navigation flow is connected" />
        <Card.Content>
          <Text>The app now transitions from splash to auth, then into the 4-tab interface.</Text>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Next Step" subtitle="Run the app after installing packages" />
        <Card.Content>
          <Text>Use Expo Go or an emulator once the dependencies are installed in your environment.</Text>
        </Card.Content>
      </Card>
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
});
