import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, Surface, Text } from 'react-native-paper';

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Surface style={styles.card} elevation={2}>
        <Text variant="headlineMedium" style={styles.title}>
          Betonio App
        </Text>
        <Text style={styles.subtitle}>Loading navigation and UI resources...</Text>
        <ActivityIndicator animating size="large" color="#0f766e" style={styles.loader} />
      </Surface>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#f6f7fb',
  },
  card: {
    borderRadius: 24,
    padding: 28,
    backgroundColor: '#ffffff',
  },
  title: {
    textAlign: 'center',
    fontWeight: '700',
    color: '#172033',
  },
  subtitle: {
    marginTop: 8,
    textAlign: 'center',
    color: '#667085',
  },
  loader: {
    marginTop: 20,
  },
});
