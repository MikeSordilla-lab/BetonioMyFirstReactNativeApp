import { ScrollView, StyleSheet } from 'react-native';
import { Avatar, List, Surface, Text } from 'react-native-paper';

const updates = [
  { title: 'Navigation Ready', description: 'Root stack now decides between auth and tabs.', icon: 'navigation-outline' },
  { title: 'Paper Installed', description: 'Buttons, cards, inputs, and lists are part of the UI plan.', icon: 'layers-outline' },
  { title: 'Expo Project', description: 'This remains a standard Expo app entry with App.js as the root.', icon: 'rocket-outline' },
];

export default function NotificationsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text variant="headlineSmall" style={styles.title}>
        Notifications
      </Text>
      <Text style={styles.subtitle}>This tab uses `List.Item` and avatars for a lightweight alert feed.</Text>

      <Surface style={styles.surface} elevation={2}>
        {updates.map((item, index) => (
          <List.Item
            key={item.title}
            title={item.title}
            description={item.description}
            left={() => <Avatar.Icon size={42} icon={item.icon} style={styles.avatar} />}
            style={[styles.item, index === updates.length - 1 && styles.lastItem]}
          />
        ))}
      </Surface>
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
  surface: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#ffffff',
  },
  item: {
    borderBottomWidth: 1,
    borderBottomColor: '#edf1f6',
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  avatar: {
    backgroundColor: '#d6eeeb',
  },
});
