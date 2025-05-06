import {useFocusEffect, useNavigation} from '@react-navigation/native';
import React, {useEffect, useRef, useState, useCallback} from 'react';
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
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import GradientHeader from '../../components/LinearGradient';
import {getAdmissionStatus} from '../../services/admissionService';

const {width} = Dimensions.get('window');

const ApplicationTrackerScreen = () => {
  const navigation = useNavigation();
  const progressAnimations = useRef([]);

  const [currentStep, setCurrentStep] = useState(-1);
  const [admissionData, setAdmissionData] = useState(null);

  const stepKeyMap = {
    application_submitted: 0,
    document_uploaded: 1,
    document_verified: 2,
    seat_allotted: 3,
    fee_paid: 4,
    physical_reporting: 5,
  };

  const steps = [
    {
      key: 'application_submitted',
      label: 'Application Submitted',
      viewScreen: 'ApplicationDetailScreen',
      postScreen: 'SubmitApplicationScreen',
    },
    {
      key: 'document_uploaded',
      label: 'Document Verification',
      viewScreen: 'ApplicationDetailScreen',
      postScreen: 'UploadDocumentsScreen',
    },
    {
      key: 'document_verified',
      label: 'Documents Verified',
      viewScreen: null,
      postScreen: null,
    },
    {
      key: 'seat_allotted',
      label: 'Seat Allotment',
      viewScreen: null,
      postScreen: null,
    },
    {
      key: 'fee_paid',
      label: 'Fee Submission',
      viewScreen: null,
      postScreen: null,
    },
    {
      key: 'physical_reporting',
      label: 'Physical Reporting',
      viewScreen: null,
      postScreen: null,
    },
  ];

  useFocusEffect(
    useCallback(() => {
      const fetchAdmission = async () => {
        try {
          const list = await getAdmissionStatus();
          if (list?.length > 0) {
            const data = list[0];
            setAdmissionData(data);
            if (
              data?.currentStep &&
              stepKeyMap.hasOwnProperty(data.currentStep)
            ) {
              setCurrentStep(stepKeyMap[data.currentStep]);
            } else {
              setCurrentStep(-1);
            }
          } else {
            setAdmissionData(null);
            setCurrentStep(-1);
          }
        } catch (error) {
          console.log('Failed to fetch admission status', error);
          setAdmissionData(null);
          setCurrentStep(-1);
        }
      };

      fetchAdmission();
    }, []),
  );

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
  }, [currentStep]);

  const handleStepPress = (step, isCompleted) => {
    if (isCompleted && step.viewScreen) {
      navigation.navigate(step.viewScreen, {data: admissionData});
    } else if (!isCompleted && step.postScreen) {
      navigation.navigate(step.postScreen, {
        admissionId: admissionData?._id,
      });
    }
  };

  const handleButtonPress = () => {
    if (!admissionData) {
      navigation.navigate('SubmitApplicationScreen');
    } else if (admissionData.currentStep === 'application_submitted') {
      navigation.navigate('UploadDocumentsScreen', {
        admissionId: admissionData._id,
      });
    } else {
      navigation.navigate('SubmitApplicationScreen', {
        viewOnly: true,
        data: admissionData,
      });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <GradientHeader />
      <ScrollView style={styles.container}>
        <View style={styles.headerContainer}>
          <TouchableOpacity>
            {/* <Icon name="arrow-back" size={22} color="#000" /> */}
          </TouchableOpacity>
          <Text style={styles.headerText}>Application</Text>
          <TouchableOpacity>
            <Icon name="notifications-outline" size={22} color="#000" />
          </TouchableOpacity>
        </View>

        <View style={styles.trackerContainer}>
          {steps.map((step, index) => {
            const isCompleted = admissionData?.progress?.find(
              p => p.key === step.key,
            )?.completed;

            return (
              <View key={index} style={styles.stepContainer}>
                <View style={styles.iconColumn}>
                  <View
                    style={[
                      styles.stepIcon,
                      index < currentStep
                        ? styles.iconCompleted
                        : index === currentStep
                        ? styles.iconCurrent
                        : styles.iconUpcoming,
                    ]}>
                    <Icon
                      name={index <= currentStep ? 'checkmark' : '?'}
                      size={14}
                      color={index <= currentStep ? 'white' : '#ccc'}
                    />
                  </View>

                  {index < steps.length - 1 && (
                    <Animated.View
                      style={[
                        styles.verticalLine,
                        index < currentStep
                          ? {backgroundColor: 'green'}
                          : {backgroundColor: '#ccc'},
                      ]}
                    />
                  )}
                </View>

                <View style={styles.stepRow}>
                  <Text
                    style={[
                      styles.stepText,
                      index <= currentStep
                        ? styles.stepTextActive
                        : styles.stepTextInactive,
                    ]}>
                    {step.label}
                  </Text>
                  {(step.viewScreen || step.postScreen) && (
                    <TouchableOpacity
                      onPress={() => handleStepPress(step, isCompleted)}>
                      <Icon name="chevron-forward" size={20} color="#002B5B" />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          })}
        </View>

        <TouchableOpacity
          style={styles.buttonContainer}
          onPress={handleButtonPress}>
          <Text style={styles.buttonText}>Functionality Button</Text>
        </TouchableOpacity>

        <View style={styles.cardContainer}>
          <Image
            source={require('../../assets/images/banner2.png')}
            resizeMode="cover"
            style={styles.cardImage}
          />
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
    marginBottom: hp('1.5%'),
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
  stepRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
  },
  stepText: {
    fontSize: wp('5%'),
    marginTop: hp('0.2%'),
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
    alignItems: 'center',
  },
  cardImage: {
    width: wp('94%'),
    height: hp('27%'),
    borderRadius: wp('2%'),
  },
});

export default ApplicationTrackerScreen;
