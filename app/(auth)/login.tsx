import { useRouter } from 'expo-router';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Pressable,
  Alert, Switch, Image, KeyboardAvoidingView, ScrollView, Platform
} from 'react-native';
import { useState, useEffect } from 'react';

export default function LoginScreen() {
  const router = useRouter();

  const [mode, setMode] = useState<'none' | 'login' | 'signup'>('none');
  const [emailOrUsername, setEmailOrUsername] = useState('');
  const [password, setPassword] = useState('');
  const [secureText, setSecureText] = useState(true);
  const [rememberMe, setRememberMe] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState('');
  const [error, setError] = useState('');

  const togglePasswordVisibility = () => setSecureText(!secureText);

  useEffect(() => {
    if (!password) return setPasswordStrength('');
    if (password.length < 6) return setPasswordStrength('Weak');
    if (password.match(/[A-Z]/) && password.match(/[0-9]/)) {
      setPasswordStrength('Strong');
    } else {
      setPasswordStrength('Medium');
    }
  }, [password]);

  const validateInputs = () => {
    if (mode === 'login') {
      if (!emailOrUsername) return 'Please enter your username.';
    } else {
      const emailRegex = /^\S+@\S+\.\S+$/;
      if (!emailRegex.test(emailOrUsername)) return 'Please enter a valid email address.';
    }
    if (password.length < 6) return 'Password must be at least 6 characters.';
    return '';
  };

  const handleSubmit = () => {
    const validation = validateInputs();
    if (validation) {
      setError(validation);
      return;
    }
    setError('');
    router.push('/(auth)/guide');
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.logoCircle}>
          <Image source={require('../../assets/aquasave.png')} style={styles.logo} />
        </View>
        <Text style={styles.title}>AquaSave</Text>

        {mode === 'none' ? (
          <>
            <TouchableOpacity style={styles.button} onPress={() => setMode('login')}>
              <Text style={styles.buttonText}>Log in</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.button} onPress={() => setMode('signup')}>
              <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TextInput
              style={styles.input}
              placeholder={mode === 'login' ? 'Username' : 'Email'}
              placeholderTextColor="#999"
              value={emailOrUsername}
              onChangeText={setEmailOrUsername}
              autoCapitalize="none"
            />
            <View style={styles.passwordContainer}>
              <TextInput
                style={{ flex: 1, fontSize: 16 }}
                placeholder="Password"
                placeholderTextColor="#999"
                secureTextEntry={secureText}
                value={password}
                onChangeText={setPassword}
              />
              <Pressable onPress={togglePasswordVisibility}>
                <Text style={{ fontSize: 18 }}>{secureText ? '👁️' : '👁️‍🗨️'}</Text>
              </Pressable>
            </View>

            {!!passwordStrength && (
              <Text style={{
                color: passwordStrength === 'Strong' ? 'green' : passwordStrength === 'Medium' ? 'orange' : 'red',
                marginBottom: 8
              }}>
                Password Strength: {passwordStrength}
              </Text>
            )}

            <View style={styles.switchRow}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Switch value={rememberMe} onValueChange={setRememberMe} />
                <Text style={{ marginLeft: 6 }}>Remember me</Text>
              </View>
              <TouchableOpacity>
                <Text style={{ color: '#007AFF' }}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>

            {error && <Text style={styles.error}>{error}</Text>}

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>{mode === 'login' ? 'Log in' : 'Sign Up'}</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
  logoCircle: {
    width: 160, height: 160, borderRadius: 80, backgroundColor: '#caf0f8',
    justifyContent: 'center', alignItems: 'center', marginBottom: 12
  },
  logo: { width: 150, height: 115, resizeMode: 'contain' },
  title: { fontSize: 28, fontFamily: 'serif', marginBottom: 32 },
  input: {
    width: 300, height: 50, borderRadius: 10, backgroundColor: '#e6f0ff',
    paddingHorizontal: 16, fontSize: 16, marginBottom: 16
  },
  passwordContainer: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#e6f0ff',
    borderRadius: 10, paddingHorizontal: 16, width: 300, height: 50, marginBottom: 20
  },
  button: {
    backgroundColor: '#caf0f8', paddingVertical: 12, borderRadius: 30,
    width: 160, alignItems: 'center', marginTop: 25
  },
  buttonText: { fontSize: 20, fontFamily: 'serif', color: '#000' },
  switchRow: {
    width: 300, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 10
  },
  error: { color: 'red', textAlign: 'center', marginBottom: 10 }
});
