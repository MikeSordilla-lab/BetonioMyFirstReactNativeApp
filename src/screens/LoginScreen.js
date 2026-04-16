import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Surface, Text, TextInput } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    login({
      name: 'Betonio Student',
      email: email.trim() || 'student@example.com',
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: 'padding', android: undefined })}
      style={styles.flex}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Surface style={styles.card} elevation={2}>
          <Text variant="headlineSmall" style={styles.title}>
            Welcome Back
          </Text>
          <Text style={styles.subtitle}>Sign in to access the bottom-tab app experience.</Text>
          <TextInput
            label="Email"
            mode="outlined"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
          />
          <TextInput
            label="Password"
            mode="outlined"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            style={styles.input}
          />
          <Button mode="contained" onPress={handleLogin} contentStyle={styles.button}>
            Login
          </Button>
          <Button mode="text" onPress={() => navigation.navigate('Register')} style={styles.link}>
            Create an account
          </Button>
        </Surface>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f6f7fb',
  },
  card: {
    borderRadius: 24,
    padding: 24,
    backgroundColor: '#ffffff',
  },
  title: {
    color: '#172033',
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 18,
    color: '#667085',
  },
  input: {
    marginBottom: 14,
  },
  button: {
    height: 48,
  },
  link: {
    marginTop: 6,
  },
});
