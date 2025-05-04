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
  TouchableOpacity,
  Alert,
} from 'react-native';
import EDInputBox from '../../../components/EDInputBox';
import EDButton from '../../../components/EDButton';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {BASE_URL} from '../../../config/url';
import {useDispatch} from 'react-redux';
import {setToken, setUser} from '../../../redux/auth/authSlice';

const SignUp = ({navigation, route}) => {
  const phone = route?.params?.phone || '';
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: '',
    phone: phone,
    otp: '',
    dob: '',
    gender: '',
  });

  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleChange = (field, value) => {
    setFormData(prev => ({...prev, [field]: value}));
  };

  const handleSubmit = async () => {
    if (!agreeTerms) {
      Alert.alert('Please agree to the terms & conditions.');
      return;
    }

    try {
      const payload = {
        phone: phone,
        otp: formData.otp,
        name: formData.name,
        dob: formData.dob,
        gender: formData.gender.toLowerCase(),
      };

      const res = await axios.post(`${BASE_URL}auth/verify-otp`, payload);
      const {token, user} = res.data;

      dispatch(setToken(token));
      dispatch(setUser(user));
      await AsyncStorage.setItem('token', token);

      navigation.replace('BottomTab');
    } catch (error) {
      console.log('Verify OTP Error:', error?.response?.data || error.message);
      Alert.alert(
        'Verification Failed',
        error?.response?.data?.message || 'Something went wrong.',
      );
    }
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
              <Text style={styles.heading}>Apply Now</Text>
              <Text style={styles.description}>
                Inspiring tomorrow's leaders with innovation and transformative
                education.
              </Text>

              <EDInputBox
                label="Your Name"
                value={formData.name}
                onChangeText={val => handleChange('name', val)}
              />
              <EDInputBox
                label="Phone number"
                type="numeric"
                value={formData.phone}
                onChangeText={val => handleChange('phone', val)}
                maxLength={10}
              />
              <EDInputBox
                label="Date of Birth"
                placeholder="YYYY-MM-DD"
                value={formData.dob}
                onChangeText={val => handleChange('dob', val)}
              />

              <Text style={styles.genderLabel}>Gender</Text>
              <View style={styles.genderContainer}>
                {['Male', 'Female', 'Other'].map(option => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.genderOption,
                      formData.gender === option && styles.genderSelected,
                    ]}
                    onPress={() => handleChange('gender', option)}>
                    <Text
                      style={[
                        styles.genderText,
                        formData.gender === option && styles.genderTextSelected,
                      ]}>
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <EDInputBox
                label="OTP"
                value={formData.otp}
                onChangeText={val => handleChange('otp', val)}
                keyboardType="numeric"
              />

              <TouchableOpacity
                style={styles.checkboxWrapper}
                onPress={() => setAgreeTerms(prev => !prev)}>
                <View
                  style={[
                    styles.checkbox,
                    agreeTerms && styles.checkboxChecked,
                  ]}
                />
                <Text style={styles.checkboxLabel}>
                  I agree to the Terms & Conditions
                </Text>
              </TouchableOpacity>

              <EDButton title="Submit" onPress={handleSubmit} />
            </ScrollView>
          </KeyboardAvoidingView>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {flex: 1, backgroundColor: '#004A79'},
  wrapper: {flex: 1},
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
    color: '#000',
    marginBottom: hp('1%'),
  },
  description: {
    fontSize: wp('3.8%'),
    color: '#444',
    marginBottom: hp('3%'),
  },
  genderLabel: {
    fontSize: wp('4.2%'),
    fontWeight: '500',
    marginBottom: hp('1%'),
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: hp('3.5%'),
  },
  genderOption: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#004A79',
    borderRadius: wp('2%'),
    paddingVertical: hp('1.2%'),
    marginRight: wp('2%'),
    alignItems: 'center',
  },
  genderSelected: {
    backgroundColor: '#004A79',
  },
  genderText: {
    color: '#004A79',
    fontSize: wp('3.8%'),
  },
  genderTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  checkboxWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp('1.5%'),
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: '#004A79',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#004A79',
  },
  checkboxLabel: {
    color: '#444',
    fontSize: wp('3.6%'),
  },
  buttonWrapper: {
    paddingHorizontal: wp('6%'),
    paddingBottom: Platform.OS === 'ios' ? hp('4%') : hp('2.5%'),
    paddingTop: hp('1.5%'),
  },
});

export default SignUp;
