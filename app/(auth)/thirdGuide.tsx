import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { useRouter } from 'expo-router';
import Logo from '~/components/Logo';

const ThirdGuide = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Logo style={styles.topCornerLogo} />
      <ImageBackground
        source={require('./fire.png')}
        resizeMode="cover"
        style={styles.central}
      ></ImageBackground>
        <Text style={styles.guideText}>
          User Guide:
          {"\n"}• Connect your sprinkler hardware properly
          {"\n"}• Enable Bluetooth or Wi-Fi as needed
          {"\n"}• Review usage alerts and map view
        </Text>

      <TouchableOpacity
        style={styles.nextButton}
        onPress={() => router.replace('/(auth)/button')}>
        <Text style={styles.nextButtonText}>Next →</Text>
      </TouchableOpacity>
    </View>
  );
}
export default ThirdGuide;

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
    central: { width: 200, height: 200, borderRadius: 80, backgroundColor: "#fff", marginBottom: 24, marginLeft: 55, marginTop: 50 },
    guideText: {
      fontSize: 16,
      lineHeight: 22,
      marginTop: 50,
      fontFamily: 'Iowan Old Style',
      marginLeft: 30,
      marginRight: 30,
  
    },
    nextButton: {
      alignSelf: 'flex-end',
      backgroundColor: '#ADD8E6',
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: 20,
      marginTop: 28,
    },
    nextButtonText: {
      fontSize: 14,
    },
  });
  