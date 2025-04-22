import React from 'react';
import {View, StyleSheet, Dimensions} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const {width} = Dimensions.get('window');

const GradientHeader = () => {
  return (
    <LinearGradient
      colors={[
        'rgba(72, 179, 248, 0.46)',
        'rgba(97, 189, 248, 0.305)',
        'rgba(122, 198, 248, 0.2275)',
        'rgba(146, 208, 248, 0.18875)',
        'rgba(171, 218, 248, 0.169375)',
        'rgba(196, 228, 248, 0.159688)',
        'rgba(221, 237, 248, 0.154844)',
        'rgba(246, 247, 248, 0.15)',
        'rgba(255, 255, 248, 0)',
      ]}
      locations={[
        -0.076, 0.2877, 0.4696, 0.5605, 0.606, 0.6287, 0.6401, 0.6515, 1.1588,
      ]}
      style={styles.gradientContainer}>
      <View style={styles.content}></View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    width: width,
    height: 250, // Adjust height based on design
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: -1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default GradientHeader;
