import React, { useRef, useState } from 'react';
import {
  SafeAreaView,
  Text,
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Image,
  TextInput,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

type RootStackParamList = {
  Login: undefined;
  OTPVerification: { phone: string };
  HomeScreen: undefined;
  BottomTab: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'OTPVerification'>;

const OTPVerification = ({ route, navigation }: Props) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [otpStatus, setOtpStatus] = useState<'default' | 'error' | 'success'>('default');

  const inputRefs = useRef<TextInput[]>([]);

  const phone = route.params?.phone || '+91';

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
  
    if (text && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  
    const combinedOtp = newOtp.join('');
    if (combinedOtp.length === 4) {
      validateOtp(combinedOtp);
    }
  };
  
  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };
  

  const validateOtp = (enteredOtp: string) => {
    if (enteredOtp === '2222') {
      setOtpStatus('success');
      setTimeout(() => navigation.replace('BottomTab'), 1000);
    } else {
      setOtpStatus('error');
    }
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
        style={styles.container}
      >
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

          {/* Editable OTP Boxes */}
          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
             <TextInput
             key={index}
             ref={(ref) => (inputRefs.current[index] = ref!)}
             value={digit}
             onChangeText={(text) => handleChange(text, index)}
             onKeyPress={(e) => handleKeyPress(e, index)}
             maxLength={1}
             keyboardType="number-pad"
             style={[styles.otpBox, { borderColor: getBorderColor() }]}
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