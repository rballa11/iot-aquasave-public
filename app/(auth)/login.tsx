import { useRouter } from 'expo-router';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  Alert,
  Switch,
  ImageBackground,
} from 'react-native';
import { useState, useEffect } from 'react';



export default function WelcomeAuthScreen() {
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
    return false;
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
    // const validation = validateInputs();
    // if (validation) {
    //   setError(validation);
    //   return;
    // }
    //setError('');
    const action = mode === 'login' ? 'logged in' : 'signed up';
    const label = mode === 'login' ? 'Username' : 'Email';
    console.log("Passed");
    Alert.alert('Success ✅', `You have successfully ${action}.\n\n${label}: ${emailOrUsername}\nPassword: ${password}`, [
      { text: 'OK', onPress: () => router.push('/(auth)/guide') },
    ]);

  };

  return (
    <View style={styles.container}>
      {/* Logo + App Name */}
      {/* <View style={styles.logo} /> */}
      
      <ImageBackground
        source={require('./aquasave.png')}
        style={styles.logo}
        resizeMode="cover"
      ></ImageBackground>
      <Text style={styles.title}>Sprinklerify</Text>

      {/* Buttons or Form */}
      {mode === 'none' && (
        <>
          <TouchableOpacity style={styles.button} onPress={() => setMode('login')}>
            <Text style={styles.buttonText}>Log in</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => setMode('signup')}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
        </>
      )}

      {mode !== 'none' && (
        <>
          {/* Username or Email */}
          <TextInput
            style={styles.input}
            placeholder={mode === 'login' ? 'Username' : 'Email'}
            placeholderTextColor="#999"
            value={emailOrUsername}
            onChangeText={setEmailOrUsername}
            autoCapitalize="none"
            keyboardType={mode === 'login' ? 'default' : 'email-address'}
          />

          {/* Password Field with Eye Icon */}
          <View style={styles.passwordContainer}>
            <TextInput
              style={{ flex: 1, fontSize: 16, color: '#333' }}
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
            <Text
              style={[
                styles.strength,
                {
                  color:
                    passwordStrength === 'Strong'
                      ? 'green'
                      : passwordStrength === 'Medium'
                      ? 'orange'
                      : 'red',
                },
              ]}>
              Password Strength: {passwordStrength}
            </Text>
          )}

          {/* Remember Me Toggle */}
          <View style={styles.rememberContainer}>
            <Switch value={rememberMe} onValueChange={setRememberMe} />
            <Text style={styles.rememberLabel}>Remember me</Text>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotLink}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Error Message */}
          {error ? <Text style={styles.error}>{error}</Text> : null}

          {/* Submit */}
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>{mode === 'login' ? 'Log in' : 'Sign Up'}</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', padding: 24 },
  logo: { width: 160, height: 160, borderRadius: 80, backgroundColor: "#fff", marginBottom: 24 },
  title: { fontSize: 18, marginBottom: 32, fontFamily: 'Iowan Old Style',},
  button: {
    width: 200,
    backgroundColor: '#d3d3d3',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: { fontSize: 16, fontFamily: 'Iowan Old Style',},
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    marginBottom: 16,
  },
  passwordContainer: {
    width: '100%',
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  strength: { fontSize: 14, marginBottom: 12 },
  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  rememberLabel: { marginLeft: 10, fontSize: 14 },
  forgotLink: { alignSelf: 'flex-end', marginBottom: 10 },
  forgotText: { fontSize: 14, color: '#007AFF' },
  error: { color: '#d9534f', marginBottom: 8, textAlign: 'center' },
});
