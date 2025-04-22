import React, {useEffect, useRef} from 'react';
import {View, StatusBar, Image, Animated, Easing} from 'react-native';
import styles from './SplashScreenStyles';

const SplashScreen = ({navigation}) => {
  // Create animated values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    // Animate logo with fade and scale
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate to Onboarding after 3 seconds
    const timer = setTimeout(() => {
      navigation.replace('OnboardingScreen');
    }, 3000);

    // Cleanup timeout on component unmount
    return () => clearTimeout(timer);
  }, [navigation, fadeAnim, scaleAnim]);

  return (
    <View style={styles.container}>
      {/* Status Bar for changing top bar color */}
      <StatusBar backgroundColor="#074872" barStyle="light-content" />

      <Animated.Image
        source={require('../../assets/images/splash_logo.png')}
        style={[
          styles.logo,
          {
            opacity: fadeAnim,
            transform: [{scale: scaleAnim}],
          },
        ]}
      />
    </View>
  );
};

export default SplashScreen;
