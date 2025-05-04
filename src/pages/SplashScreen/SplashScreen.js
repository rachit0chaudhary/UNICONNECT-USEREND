import React, {useEffect, useRef} from 'react';
import {View, StatusBar, Image, Animated, Easing} from 'react-native';
import styles from './SplashScreenStyles';
import {useNavigation} from '@react-navigation/native';

const SplashScreen = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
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
  }, []);

  return (
    <View style={styles.container}>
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
