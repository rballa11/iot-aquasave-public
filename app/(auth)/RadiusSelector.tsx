import React, { useState, useContext } from 'react';
import MapView, { Circle, Region } from 'react-native-maps';
import { View, StyleSheet, Text, Button } from 'react-native';
import Slider from '@react-native-community/slider';
import { useNavigation } from '@react-navigation/native';
import { AlertSettingsContext} from './AlertSettingsContext';

export default function RadiusSelector(): React.ReactElement {
  const [radius, setRadius] = useState<number>(50000);
  const [region, setRegion] = useState<Region>({
    latitude: 37.7749,
    longitude: -122.4194,
    latitudeDelta: 0.5,
    longitudeDelta: 0.5,
  });

  const navigation = useNavigation();
  const { setAlertSettings } = useContext(AlertSettingsContext);

  const handleContinue = () => {
    setAlertSettings({
      radius,
      location: {
        latitude: region.latitude,
        longitude: region.longitude,
      },
    });
    //navigation.navigate('Home'); // Navigate to the "Home" screen
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={region}
        onRegionChangeComplete={setRegion}
      >
        <Circle
          center={{ latitude: region.latitude, longitude: region.longitude }}
          radius={radius}
          strokeColor="rgba(0, 0, 255, 0.5)"
          fillColor="rgba(0, 0, 255, 0.2)"
        />
      </MapView>

      <View style={styles.sliderContainer}>
        <Text style={styles.sliderLabel}>Set alert radius around your area:</Text>
        <Text style={styles.sliderLabel}>{(radius / 1000).toFixed(1)} km</Text>
        <Slider
          minimumValue={10000}
          maximumValue={100000}
          step={1000}
          value={radius}
          onValueChange={setRadius}
          minimumTrackTintColor="#1E90FF"
          maximumTrackTintColor="#000000"
        />
        <Button title="Continue" onPress={handleContinue} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  sliderContainer: {
    padding: 16,
    backgroundColor: '#fff',
  },
  sliderLabel: {
    textAlign: 'center',
    marginBottom: 8,
    fontSize: 16,
    fontWeight: '500',
  },
});
