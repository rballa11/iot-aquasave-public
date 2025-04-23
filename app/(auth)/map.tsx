import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Text, TouchableOpacity } from 'react-native';
//error with the import
import MapView, { Marker } from 'react-native-maps';
import axios from 'axios';
import { useRouter } from 'expo-router';
import Logo from '~/components/Logo';


const MapScreen = () => {
    const router = useRouter();
  const [fireData, setFireData] = useState<{ latitude: number; longitude: number; brightness: number }[]>([]);
  const [loading, setLoading] = useState(true);
const MAP_KEY = 'b9d3913527ef986e630bf3a200c6c12f';
  const FIRE_API_URL = 'https://firms.modaps.eosdis.nasa.gov/api/area/csv/b9d3913527ef986e630bf3a200c6c12f/VIIRS_SNPP_NRT/world/1/2025-04-23';

  useEffect(() => {
    const fetchFires = async () => {
      try {
        const res = await axios.get(FIRE_API_URL); // Add auth headers if needed
        // Assume format: [{ latitude: xx, longitude: yy, brightness: 300 }, ...]
        const data = res.data.split('\n').slice(1).map((line : string) => {
          const [latitude, longitude, brightness] = line.split(',');
          return {
            latitude: parseFloat(latitude),
            longitude: parseFloat(longitude),
            brightness: parseFloat(brightness),
          };
        });

        //console.log('Fire data response:', data);
        setFireData(data);

      } catch (error) {
        console.error('Error fetching fire data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFires();
  }, []);

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="#FF4500" style={styles.loader} />
      ) : (
        
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: 31,
              longitude: -97,
              latitudeDelta: 15,
              longitudeDelta: 15,
            }}
          >
            {fireData.map((fire, index) => (
              <Marker
                key={index}
                coordinate={{
                  latitude: fire.latitude,
                  longitude: fire.longitude,
                }}
                title="Wildfire"
                description={`Brightness: ${fire.brightness}`}
                pinColor="red"
              />
            ))}
            <Logo style={{ position: 'absolute', top: 10, right: 10 } } />
            <TouchableOpacity
              style={styles.nextButton}
              onPress={() => router.replace('/(auth)/button')}>
              <Text style={styles.nextButtonText}>Next →</Text>
            </TouchableOpacity>
          </MapView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
  },
  nextButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#ADD8E6',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 625,
    marginRight: 10,
  },
  nextButtonText: {
    fontSize: 14,
  },
});

export default MapScreen;
