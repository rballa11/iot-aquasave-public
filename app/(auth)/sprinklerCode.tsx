// File: app/(auth)/sprinklerCode.tsx

import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';

const SprinklerCodePage = () => {
  const router = useRouter();
  const [code, setCode] = useState(['', '', '', '']);
  const inputs = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text.slice(-1);
    setCode(newCode);

    if (text && index < 3) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleBack = () => {
    router.back();
  };

  const handleNext = () => {
    const sprinklerCode = code.join('');
    if (sprinklerCode.length === 4) {
      // Do something with the code
      alert(`Sprinkler Code: ${sprinklerCode}`);
      router.push('/(auth)/map'); // navigate to map or next page
    } else {
      alert('Please enter the full 4-digit code');
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo (top right) */}
      <TouchableOpacity style={styles.logoContainer} onPress={() => router.push('/(auth)/guide')}>
        <Image source={require('../../assets/aquasave.png')} style={styles.logo} />
      </TouchableOpacity>

      {/* Code Prompt */}
      <Text style={styles.prompt}>What is your sprinkler code? (Sent through email!)</Text>

      {/* Code Inputs */}
      <View style={styles.codeInputContainer}>
        {code.map((value, index) => (
          <TextInput
            key={index}
            ref={(ref) => (inputs.current[index] = ref)}
            style={styles.codeBox}
            keyboardType="numeric"
            maxLength={1}
            value={value}
            onChangeText={(text) => handleChange(text, index)}
          />
        ))}
      </View>

      {/* Navigation Arrows */}
      <View style={styles.navigationContainer}>
        <TouchableOpacity onPress={handleBack}>
          <Text style={styles.arrow}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={handleNext}>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SprinklerCodePage;

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  logoContainer: {
    position: 'absolute',
    top: 40,
    right: 24,
    zIndex: 1,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#caf0f8',
    resizeMode: 'contain',
  },
  prompt: {
    fontSize: 16,
    fontFamily: 'serif',
    textAlign: 'center',
    marginBottom: 24,
  },
  codeInputContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 32,
  },
  codeBox: {
    width: 60,
    height: 60,
    backgroundColor: '#f0f0f0',
    textAlign: 'center',
    fontSize: 24,
    borderRadius: 8,
  },
  navigationContainer: {
    position: 'absolute',
    bottom: 40,
    width: width - 48,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  arrow: {
    fontSize: 28,
    color: '#003049',
  },
});
