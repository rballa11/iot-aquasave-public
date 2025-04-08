import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';

export default function OrganizationScreen() {
  const [org, setOrg] = useState('');
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Sprinklerify</Text>
      <Text style={styles.label}>What is the name of your organization?</Text>
      <TextInput
        value={org}
        onChangeText={setOrg}
        placeholder="Organization name"
        style={styles.input}
      />
      <Button title="Next →" onPress={() => router.push('/(auth)/sprinkler')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 24, justifyContent: 'center' },
  logo: { fontSize: 16, marginBottom: 60 },
  label: { fontSize: 16, marginBottom: 10 },
  input: {
    height: 50,
    backgroundColor: '#f3f3f3',
    borderRadius: 6,
    paddingHorizontal: 12,
    marginBottom: 24,
  },
});
