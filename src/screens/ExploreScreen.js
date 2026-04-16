import { ScrollView, StyleSheet } from 'react-native';
import { Card, Chip, Text } from 'react-native-paper';

const categories = ['UI Components', 'Navigation', 'State Management', 'Expo Tooling'];

export default function ExploreScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text variant="headlineSmall" style={styles.title}>
        Explore
      </Text>
      <Text style={styles.subtitle}>Browse the topics included in this sample React Native app.</Text>

      <Card style={styles.card}>
        <Card.Title title="Learning Tracks" subtitle="Tap ideas to expand later" />
        <Card.Content style={styles.chipRow}>
          {categories.map((category) => (
            <Chip key={category} style={styles.chip}>
              {category}
            </Chip>
          ))}
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Title title="Why This Screen Exists" />
        <Card.Content>
          <Text>
            It gives the second bottom tab a concrete purpose while showing another Paper card layout.
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    backgroundColor: '#f6f7fb',
  },
  title: {
    color: '#172033',
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 16,
    color: '#667085',
  },
  card: {
    marginBottom: 16,
    backgroundColor: '#ffffff',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#fff3db',
  },
});
