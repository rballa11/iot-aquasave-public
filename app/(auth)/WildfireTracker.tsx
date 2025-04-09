import React, { useEffect, useState, useContext } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import axios from 'axios';
import { AlertSettingsContext } from './AlertSettingsContext';
import * as Notifications from 'expo-notifications';
import * as TaskManager from 'expo-task-manager';
import * as BackgroundFetch from 'expo-background-fetch';

const NASA_API_KEY = 'qO8U7EOYI0xaBbZPKGkZHXL9W0EB4TohRlAgse1r';
const BACKGROUND_TASK = 'wildfire-background-fetch';

interface Fire {
  latitude: number;
  longitude: number;
}

const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371e3;
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) *
    Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

export default function WildfireTracker(): React.ReactElement {
  const [fires, setFires] = useState<Fire[]>([]);
  const { alertSettings } = useContext(AlertSettingsContext);

  const fetchFires = async () => {
    try {
      const response = await axios.get(
        `https://firms.modaps.eosdis.nasa.gov/api/country/csv/${NASA_API_KEY}/VIIRS_SNPP_NRT/USA/1/`
      );
      const lines = (response.data as string).trim().split('\n');
      const fireData: Fire[] = lines.slice(1).map((line: string) => {
        const [latitude, longitude] = line.split(',').slice(0, 2).map(Number);
        return { latitude, longitude };
      });
      setFires(fireData);

      if (alertSettings) {
        const { radius, location } = alertSettings;
        const isNearby = fireData.some((fire) => {
          const dist = getDistance(
            location.latitude,
            location.longitude,
            fire.latitude,
            fire.longitude
          );
          return dist <= radius;
        });

        if (isNearby) {
          Alert.alert('🔥 Wildfire Alert', 'A wildfire is within your alert radius!');

          await Notifications.scheduleNotificationAsync({
            content: {
              title: '🔥 Wildfire Alert',
              body: 'A wildfire is within your alert radius!',
            },
            trigger: null,
          });
        }
      }
    } catch (error) {
      console.error('Error fetching fire data:', error);
    }
  };

  useEffect(() => {
    fetchFires();

    const interval = setInterval(() => {
      fetchFires();
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [alertSettings]);

  useEffect(() => {
    const registerBackgroundTask = async () => {
      try {
        await BackgroundFetch.registerTaskAsync(BACKGROUND_TASK, {
          minimumInterval: 15 * 60,
          stopOnTerminate: false,
          startOnBoot: true,
        });
      } catch (error) {
        console.log('Failed to register background task', error);
      }
    };

    registerBackgroundTask();
  }, []);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: alertSettings?.location.latitude || 37.7749,
          longitude: alertSettings?.location.longitude || -122.4194,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        }}
      >
        {fires.map((fire, index) => (
          <Marker
            key={index}
            coordinate={{ latitude: fire.latitude, longitude: fire.longitude }}
            title={`Wildfire #${index + 1}`}
          />
        ))}

        {alertSettings && (
          <Circle
            center={alertSettings.location}
            radius={alertSettings.radius}
            strokeColor="rgba(255, 0, 0, 0.6)"
            fillColor="rgba(255, 0, 0, 0.2)"
          />
        )}
      </MapView>
    </View>
  );
}

TaskManager.defineTask(BACKGROUND_TASK, async () => {
  try {
    const response = await axios.get(
      `https://firms.modaps.eosdis.nasa.gov/api/country/csv/${NASA_API_KEY}/VIIRS_SNPP_NRT/USA/1/`
    );
    const lines = (response.data as string).trim().split('\n');
    const fireData: Fire[] = lines.slice(1).map((line: string) => {
      const [latitude, longitude] = line.split(',').slice(0, 2).map(Number);
      return { latitude, longitude };
    });

    return BackgroundFetch.BackgroundFetchResult.NewData;
  } catch (error) {
    console.error('Background fetch error:', error);
    return BackgroundFetch.BackgroundFetchResult.Failed;
  }
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});
