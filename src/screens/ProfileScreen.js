import { ScrollView, StyleSheet, View } from 'react-native';
import { Avatar, Button, Card, Chip, Surface, Text } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
  const { currentUser, logout } = useAuth();

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Surface style={styles.profileCard} elevation={2}>
        <Avatar.Text
          size={72}
          label={(currentUser?.name || 'SU')
            .split(' ')
            .map((part) => part[0])
            .join('')
            .slice(0, 2)
            .toUpperCase()}
          style={styles.avatar}
        />
        <Text variant="headlineSmall" style={styles.name}>
          {currentUser?.name || 'Student User'}
        </Text>
        <Text style={styles.email}>{currentUser?.email || 'student@example.com'}</Text>
        <View style={styles.badges}>
          <Chip style={styles.badge}>Expo</Chip>
          <Chip style={styles.badge}>React Native Paper</Chip>
        </View>
      </Surface>

      <Card style={styles.card}>
        <Card.Title title="Profile Summary" subtitle="Stored in context only" />
        <Card.Content>
          <Text>No backend is connected here. Logging out simply resets the local auth state.</Text>
        </Card.Content>
      </Card>

      <Button mode="contained" onPress={logout} contentStyle={styles.button}>
        Logout
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    backgroundColor: '#f6f7fb',
  },
  profileCard: {
    alignItems: 'center',
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
    backgroundColor: '#ffffff',
  },
  avatar: {
    backgroundColor: '#0f766e',
  },
  name: {
    marginTop: 14,
    color: '#172033',
    fontWeight: '700',
  },
  email: {
    marginTop: 4,
    color: '#667085',
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
  },
  badge: {
    backgroundColor: '#e8f3f2',
  },
  card: {
    marginBottom: 16,
    backgroundColor: '#ffffff',
  },
  button: {
    height: 48,
  },
});
