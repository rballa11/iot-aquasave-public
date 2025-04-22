// import React, { useEffect, useState } from 'react';
// import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
// //error with the import
// import MapView, { Marker } from 'react-native-maps';
// import axios from 'axios';
// import { useRouter } from 'expo-router';


// const MapScreen = () => {
//     const router = useRouter();
//   const [fireData, setFireData] = useState<{ latitude: number; longitude: number; brightness: number }[]>([]);
//   const [loading, setLoading] = useState(true);
// const MAP_KEY = 'b9d3913527ef986e630bf3a200c6c12f';
//   const FIRE_API_URL = 'https://firms.modaps.eosdis.nasa.gov/mapserver/mapkey_status/?MAP_KEY=' + MAP_KEY;

//   useEffect(() => {
//     const fetchFires = async () => {
//       try {
//         const res = await axios.get(FIRE_API_URL); // Add auth headers if needed
//         // Assume format: [{ latitude: xx, longitude: yy, brightness: 300 }, ...]
//         setFireData(res.data);
//       } catch (error) {
//         console.error('Error fetching fire data:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFires();
//   }, []);

//   return (
//     <View style={styles.container}>
//       {loading ? (
//         <ActivityIndicator size="large" color="#FF4500" style={styles.loader} />
//       ) : (
//         <MapView
//           style={styles.map}
//           initialRegion={{
//             latitude: 37.7749,
//             longitude: -122.4194,
//             latitudeDelta: 20,
//             longitudeDelta: 20,
//           }}
//         >
//           {fireData.map((fire, index) => (
//             <Marker
//               key={index}
//               coordinate={{
//                 latitude: fire.latitude,
//                 longitude: fire.longitude,
//               }}
//               title="Wildfire"
//               description={`Brightness: ${fire.brightness}`}
//               pinColor="red"
//             />
//           ))}
//         </MapView>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
//   map: {
//     flex: 1,
//   },
//   loader: {
//     flex: 1,
//     justifyContent: 'center',
//   },
// });

// export default MapScreen;
