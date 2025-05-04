import React, {useRef, useState} from 'react';
import {
  SafeAreaView,
  Text,
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Image,
  TextInput,
  Alert,
} from 'react-native';
import {useDispatch} from 'react-redux';
import {loginOtp} from '../../../redux/auth/authApi';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const OTPVerification = ({route, navigation}) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [otpStatus, setOtpStatus] = useState('default');

  const inputRefs = useRef([]);

  const phone = route?.params?.phone || '+91';
  const dispatch = useDispatch();

  const handleChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    const combinedOtp = newOtp.join('');
    if (combinedOtp.length === 6) {
      validateOtp(combinedOtp, phone);
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const validateOtp = (enteredOtp, phone) => {
    dispatch(
      loginOtp({
        phone,
        otp: enteredOtp,
      }),
    )
      .unwrap()
      .then(() => {
        navigation.navigate('HomeScreen');
      })
      .catch(err => {
        setOtpStatus('error');
        Alert.alert('Login Failed', err.message);
      });
  };

  const getBorderColor = () => {
    switch (otpStatus) {
      case 'error':
        return 'red';
      case 'success':
        return 'green';
      default:
        return '#004A79';
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}>
        <View style={styles.logoWrapper}>
          <Image
            source={require('../../../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Verify Yourself</Text>
          <Text style={styles.subheading}>
            We’ve sent a verification code to{'\n'}
            <Text style={styles.phone}>{phone}</Text>
          </Text>

          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={ref => (inputRefs.current[index] = ref)}
                value={digit}
                onChangeText={text => handleChange(text, index)}
                onKeyPress={e => handleKeyPress(e, index)}
                maxLength={1}
                keyboardType="number-pad"
                style={[styles.otpBox, {borderColor: getBorderColor()}]}
                returnKeyType="done"
              />
            ))}
          </View>

          {otpStatus === 'error' && (
            <Text style={styles.errorText}>OTP Invalid</Text>
          )}

          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>Didn’t receive an OTP?</Text>
            <Text style={styles.resendLink}>Resend OTP</Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#004A79',
  },
  container: {
    flex: 1,
  },
  logoWrapper: {
    alignItems: 'center',
    paddingTop: hp('6%'),
    paddingBottom: hp('1%'),
  },
  logo: {
    width: wp('40%'),
    height: hp('6%'),
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: wp('6%'),
    borderTopRightRadius: wp('6%'),
    padding: wp('6%'),
  },
  heading: {
    fontSize: wp('6%'),
    fontWeight: '700',
    color: '#000',
    marginBottom: hp('1%'),
  },
  subheading: {
    fontSize: wp('4%'),
    color: '#555',
    marginBottom: hp('3%'),
  },
  phone: {
    color: '#004A79',
    fontWeight: '600',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp('3%'),
    marginTop: hp('2%'),
    paddingHorizontal: wp('6%'),
  },
  otpBox: {
    width: wp('14%'),
    height: wp('14%'),
    borderWidth: 2,
    borderRadius: wp('3%'),
    fontSize: wp('6%'),
    color: '#000',
    textAlign: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: wp('3.5%'),
    textAlign: 'center',
    marginBottom: hp('2%'),
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  resendText: {
    fontSize: wp('3.6%'),
    color: '#333',
  },
  resendLink: {
    fontSize: wp('3.8%'),
    fontWeight: '600',
    color: '#0073A6',
  },
});

export default OTPVerification;
