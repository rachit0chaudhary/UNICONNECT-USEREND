import React, {useState} from 'react';
import {
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  StyleSheet,
  Image,
  Text,
  Keyboard,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import EDInputBox from '../../../components/EDInputBox';
import EDButton from '../../../components/EDButton';
import {useDispatch} from 'react-redux';
import {loginUser} from '../../../redux/auth/authApi';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const Login = ({navigation}) => {
  const [mobile, setMobile] = useState('');
  const dispatch = useDispatch();

  const handleContinue = () => {
    if (mobile.length === 10) {
      navigation.navigate('OTPVerification', {phone: `+91 ${mobile}`});
    }
  };

  const handleLogin = () => {
    dispatch(
      loginUser({
        phone: mobile,
      }),
    )
      .unwrap()
      .then(() => {
        navigation.navigate('OTPVerification', {phone: mobile});
      })
      .catch(err => {
        Alert.alert('Login Failed', err.message);
      });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.wrapper}>
          <View style={styles.logoWrapper}>
            <Image
              source={require('../../../assets/images/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <KeyboardAvoidingView
            style={styles.card}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView
              contentContainerStyle={styles.cardContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}>
              <Text style={styles.heading}>Login</Text>
              <Text style={styles.description}>
                Empowering the leaders of tomorrow through innovation,
                excellence, and transformative education.
              </Text>

              <EDInputBox
                label="Enter Mobile Number"
                type="numeric"
                value={mobile}
                onChangeText={setMobile}
                placeholder="9876543210"
                maxLength={10}
              />
            </ScrollView>

            <View style={styles.buttonWrapper}>
              <EDButton
                title="Continue"
                onPress={handleLogin}
                disabled={mobile.length !== 10}
              />
            </View>
          </KeyboardAvoidingView>

          <View style={styles.bottomSignUp}>
            <Text style={styles.signupText}>
              New here?{' '}
              <Text
                style={styles.signupLink}
                onPress={() => navigation.navigate('Register')}>
                Sign up
              </Text>
            </Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#004A79',
  },
  wrapper: {
    flex: 1,
  },
  logoWrapper: {
    alignItems: 'center',
    paddingTop: hp('6%'),
    paddingBottom: hp('2.5%'),
  },
  logo: {
    width: wp('40%'),
    height: hp('7%'),
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: wp('6%'),
    borderTopRightRadius: wp('6%'),
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  cardContent: {
    paddingHorizontal: wp('6%'),
    paddingTop: hp('3.5%'),
    flexGrow: 1,
  },
  heading: {
    fontSize: wp('7%'),
    fontWeight: '500',
    textAlign: 'left',
    marginBottom: hp('1%'),
    color: '#000',
  },
  description: {
    fontSize: wp('3.8%'),
    color: '#444',
    textAlign: 'left',
    lineHeight: hp('2.5%'),
    marginBottom: hp('3%'),
  },
  buttonWrapper: {
    paddingHorizontal: wp('6%'),
    paddingBottom: Platform.OS === 'ios' ? hp('4%') : hp('2.5%'),
    paddingTop: hp('1.5%'),
  },
  bottomSignUp: {
    alignItems: 'center',
    paddingBottom: hp('2%'),
    backgroundColor: '#fff',
  },
  signupText: {
    fontSize: wp('3.5%'),
    color: '#222',
  },
  signupLink: {
    fontWeight: '600',
    color: '#0073A6',
  },
});

export default Login;
