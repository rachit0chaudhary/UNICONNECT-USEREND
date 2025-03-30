import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const EDLogoHeader = () => {
  return (
    <View style={styles.container}>
      <View style={styles.logoWrapper}>
        <Image source={require('../assets/images/logo.png')} style={styles.logo} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>Get started with us</Text>
        <Text style={styles.subtitle}>
          Empowering the leaders of tomorrow through innovation, excellence, and transformative education.
        </Text>
      </View>
    </View>
  );
};

export default EDLogoHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#004A79',
    borderBottomLeftRadius: wp('8%'),
    borderBottomRightRadius: wp('8%'),
    paddingBottom: hp('4%'),
  },
  logoWrapper: {
    alignItems: 'center',
    paddingTop: hp('6%'),
  },
  logo: {
    width: wp('40%'),
    height: hp('7%'),
    resizeMode: 'contain',
  },
  content: {
    backgroundColor: '#fff',
    marginTop: hp('3%'),
    marginHorizontal: wp('6%'),
    borderRadius: wp('6%'),
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('5%'),
    alignItems: 'center',
    elevation: 3,
  },
  title: {
    fontSize: wp('5.5%'),
    fontWeight: '700',
    color: '#000',
    marginBottom: hp('1%'),
    textAlign: 'center',
  },
  subtitle: {
    fontSize: wp('3.8%'),
    color: '#555',
    textAlign: 'center',
    lineHeight: hp('2.5%'),
  },
});
