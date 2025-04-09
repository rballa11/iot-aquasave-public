import { Redirect } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { ScreenContent } from '~/components/ScreenContent';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RadiusSelector from '../(auth)/RadiusSelector';
import WildfireTracker from '../(auth)/WildfireTracker';
import { AlertSettingsProvider } from '../(auth)/AlertSettingsContext';

const Stack = createNativeStackNavigator();
export default function Index() {
  return (
    <>
      <Redirect href="/(auth)/login" />
      <AlertSettingsProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="RadiusSelector">
            <Stack.Screen name="RadiusSelector" component={RadiusSelector} />
            <Stack.Screen name="Home" component={WildfireTracker} />
          </Stack.Navigator>
        </NavigationContainer>
      </AlertSettingsProvider>
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
});
