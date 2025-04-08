// File: app/(auth)/guide.tsx

import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, Dimensions, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

const { width, height } = Dimensions.get('window');

const features = [
  {
    image: require('../../assets/sprinkler.png'),
    text: 'An automatic sprinkler system in your neighborhood that activates when it detects fires!',
  },
  {
    image: require('../../assets/weather.png'),
    text: 'Connected to real-time weather data and fire alert systems!',
  },
  {
    image: require('../../assets/fire.png'),
    text: 'A cost-effective and easy-to-install solution for neighborhoods in wildfire-prone areas.',
  },
];

const GuidePage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const router = useRouter();

  const handleScroll = (event: any) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  return (
    <View style={styles.container}>
      {/* Back Button on the top-left */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity>

      {/* Logo on the top-right */}
      <TouchableOpacity style={styles.logoContainer} onPress={() => router.push('/(auth)/guide')}>
        <Image source={require('../../assets/aquasave.png')} style={styles.logo} />
      </TouchableOpacity>

      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ alignItems: 'center' }}
      >
        {features.map((feature, index) => (
          <View style={styles.slide} key={index}>
            <View style={styles.content}>
              <Image source={feature.image} style={styles.featureImage} />
              <Text style={styles.featureText}>{feature.text}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.dotsContainer}>
        {features.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, currentIndex === index && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
};

export default GuidePage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 24,
    zIndex: 1,
  },
  backArrow: {
    fontSize: 28,
    color: '#000',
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
  slide: {
    width,
    height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    maxWidth: 300,
  },
  featureImage: {
    width: width * 0.2,
    height: width * 0.2,
    resizeMode: 'contain',
    marginBottom: 30,
  },
  featureText: {
    fontSize: 22,
    fontFamily: 'serif',
    textAlign: 'center',
    lineHeight: 26,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 40,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#caf0f8',
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#0077b6',
  },
});
