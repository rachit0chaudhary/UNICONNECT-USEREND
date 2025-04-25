import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

import LinearGradient from 'react-native-linear-gradient';
import GradientHeader from '../../components/LinearGradient';

const { width } = Dimensions.get('window');

const ApplicationTrackerScreen = () => {
  const progressAnimations = useRef([]);
  const navigation = useNavigation();

  const steps = [
    'Application Submitted',
    'Document Verification',
    'Seat Allotment',
    'Fee Submission',
    'Physical Reporting',
  ];

  const currentStep = 2; // currently active step

  useEffect(() => {
    steps.forEach((_, index) => {
      if (index < currentStep) {
        progressAnimations.current[index] = new Animated.Value(0);
        Animated.timing(progressAnimations.current[index], {
          toValue: 20,
          duration: 800,
          useNativeDriver: false,
        }).start();
      }
    });
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <GradientHeader/>
      <ScrollView style={styles.container}>
        <View style={styles.headerContainer}>
        <TouchableOpacity >
            {/* <Icon name="arrow-back" size={22} color="#000" /> */}
          </TouchableOpacity>
          <Text style={styles.headerText}>Application</Text>
          <TouchableOpacity>
            <Icon name="notifications-outline" size={22} color="#000" />
          </TouchableOpacity>
        </View>

        <View style={styles.trackerContainer}>
          {steps.map((step, index) => (
            <View key={index} style={styles.stepContainer}>
              <View style={styles.iconColumn}>
                <View
                  style={[styles.stepIcon,
                    index < currentStep
                      ? styles.iconCompleted
                      : index === currentStep
                      ? styles.iconCurrent
                      : styles.iconUpcoming,
                  ]}
                >
                  <Icon
                    name={index <= currentStep ? 'checkmark' : '?'}
                    size={14}
                    color={index <= currentStep ? 'white' : '#ccc'}
                    style={styles.icon}
                  />
                </View>

                {index < steps.length - 1 && (
                  <Animated.View
                    style={[styles.verticalLine,
                      index < currentStep
                        ? {  backgroundColor: 'green' }
                        : { backgroundColor: '#ccc' },
                    ]}
                  />
                )}
              </View>

              <Text
                style={[
                  styles.stepText,
                  index <= currentStep
                    ? styles.stepTextActive
                    : styles.stepTextInactive,
                ]}
              >
                {step}
              </Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.buttonContainer}>
          <Text style={styles.buttonText}>Functionality Button</Text>
        </TouchableOpacity>

        <View style={styles.cardContainer}>
          {/* <Text style={styles.cardTitle}>Aharada Education</Text>
          <Text style={styles.cardSubtitle}>Soar High with World-Class Learning</Text> */}
          <Image
            source={require('../../assets/images/banner2.png')}
            resizeMode="cover"
            style={styles.cardImage}
          />
          {/* <TouchableOpacity style={styles.brochureButton}>
            <Icon name="download" size={16} color="#fff" />
            <Text style={styles.brochureText}>Download Brochure</Text>
          </TouchableOpacity> */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    
  },
  container: {
    flex: 1,
   
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp('5%'),
    paddingVertical: hp('2%'),
   
  },
  headerText: {
    fontSize: wp('5.5%'),
    fontWeight: '700',
    color: '#002B5B',
  },
  trackerContainer: {
    paddingHorizontal: wp('5%'),
    marginVertical: hp('2%'),
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: hp('0%'),
  },
  iconColumn: {
    alignItems: 'center',
    marginRight: wp('4%'),
  },
  stepIcon: {
    width: wp('6%'),
    height: wp('6%'),
    borderRadius: wp('6.5%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCompleted: {
    backgroundColor: 'green',
  },
  iconCurrent: {
    backgroundColor: 'green',
  },
  iconUpcoming: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  verticalLine: {
    width: wp('0.6%'),
    height: hp('5%'),
    marginVertical: hp('0.5%'),
    backgroundColor: '#ccc',
  },
  stepText: {
    fontSize: wp('5%'),
    marginTop: hp('0%'),
  },
  stepTextActive: {
    fontWeight: '700',
    color: '#002B5B',
  },
  stepTextInactive: {
    color: '#b3b3b3',
  },
  buttonContainer: {
    marginVertical: hp('3%'),
    marginHorizontal: wp('5%'),
    paddingVertical: hp('2%'),
    backgroundColor: '#074872',
    borderRadius: wp('8%'),
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: wp('4.5%'),
  },
  cardContainer: {

    marginHorizontal: wp('5%'),
    // padding: wp('4%'),
    // borderRadius: wp('3%'),
    // elevation: 3,
    // shadowColor: '#000',
    // shadowOpacity: 0.1,
    // shadowRadius: 4,
    // shadowOffset: { width: 0, height: 2 },
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: wp('5%'),
    fontWeight: 'bold',
    color: '#000',
  },
  cardSubtitle: {
    fontSize: wp('4%'),
    color: '#444',
    marginBottom: hp('1.5%'),
  },
  cardImage: {
    width: wp('94%'),
    height: hp('27%'),
    borderRadius: wp('2%'),
  },
  brochureButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp('2%'),
    backgroundColor: '#002B5B',
    paddingHorizontal: wp('4%'),
    paddingVertical: hp('1.2%'),
    borderRadius: wp('2%'),
  },
  brochureText: {
    color: '#fff',
    marginLeft: wp('2%'),
    fontSize: wp('4%'),
  },
});



export default ApplicationTrackerScreen;
