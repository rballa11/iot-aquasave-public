import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Logo from '~/components/Logo';

export default function UserGuideScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Logo style={styles.topCornerLogo} />
      <Text style={styles.title}>Sprinklerify</Text>
      <Text style={styles.label}>User guide:</Text>

      <ScrollView style={styles.scroll} contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.guideText}>
          Ensure to:
          {"\n\n"}• Connect your sprinkler hardware properly
          {"\n"}• Enable Bluetooth or Wi-Fi as needed
          {"\n"}• Check for updates regularly
          {"\n"}• Confirm your sprinkler code matches
          {"\n"}• Review usage alerts and map view
        </Text>
      </ScrollView>

      <TouchableOpacity
        style={styles.nextButton}
        onPress={() => router.replace('/(auth)/button')}>
        <Text style={styles.nextButtonText}>Next →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  topCornerLogo: {marginTop: 5, marginLeft: 285},
  container: { flex: 1, padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 18, marginBottom: 24 },
  label: { fontSize: 16, marginBottom: 12 },
  scroll: {
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    maxHeight: 300,
  },
  guideText: {
    fontSize: 14,
    lineHeight: 22,
  },
  nextButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#d3d3d3',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 20,
  },
  nextButtonText: {
    fontSize: 14,
  },
});
