import React from 'react';
import MapView from 'react-native-maps';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { PROVIDER_GOOGLE } from 'react-native-maps';

export default function Map() {
    const initialRegion = {
        latitude: 30.375,
        longitude: -97.85,
        latitudeDelta: 0.5,
        longitudeDelta: 0.5,
      };
    const router = useRouter();
    const MAP_KEY = 'b9d3913527ef986e630bf3a200c6c12f';
    const FIRE_API_URL = 'https://firms.modaps.eosdis.nasa.gov/mapserver/mapkey_status/?MAP_KEY=' + MAP_KEY;
    
  return (
    <View style={styles.container}>
      <MapView style={styles.map} 
      initialRegion={initialRegion} 
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
});
