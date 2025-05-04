import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  PermissionsAndroid,
  Platform,
  Alert,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import GradientHeader from '../../../components/LinearGradient';
import {launchImageLibrary} from 'react-native-image-picker';
import {uploadUserStory} from '../../../services/storyService';
import {showMessage} from 'react-native-flash-message';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSelector} from 'react-redux';
import {BASE_URL} from '../../../config/url';

import {
  check,
  request,
  PERMISSIONS,
  RESULTS,
  openSettings,
} from 'react-native-permissions';

const HomeScreen = () => {
  const navigation = useNavigation();

  const [visibleStories, setVisibleStories] = useState([]);

  const token = useSelector(state => state.auth.token);

  const handleNavigate = screen => {
    if (screen === 'Admissions') {
      Linking.openURL('https://aharadaedu.in/');
    } else {
      navigation.navigate(screen);
    }
  };

  const requestAppPermissions = async () => {
    try {
      // Gallery Permission
      const galleryPermission =
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.PHOTO_LIBRARY
          : Platform.Version >= 33
          ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
          : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;

      const galleryResult = await request(galleryPermission);
      if (
        galleryResult === RESULTS.BLOCKED ||
        galleryResult === RESULTS.DENIED
      ) {
        Alert.alert(
          'Gallery Permission Required',
          'Please enable gallery access from settings to upload stories or posts.',
          [
            {text: 'Cancel', style: 'cancel'},
            {text: 'Open Settings', onPress: () => openSettings()},
          ],
        );
      }

      // Push Notification Permission (Android 13+)
      if (Platform.OS === 'android' && Platform.Version >= 33) {
        const notifResult = await request(
          PERMISSIONS.ANDROID.POST_NOTIFICATIONS,
        );
        if (notifResult === RESULTS.BLOCKED || notifResult === RESULTS.DENIED) {
          Alert.alert(
            'Notifications Disabled',
            'Please enable notifications to receive alerts and messages.',
            [
              {text: 'Cancel', style: 'cancel'},
              {text: 'Open Settings', onPress: () => openSettings()},
            ],
          );
        }
      }

      // Optional: Location Permission (Uncomment if you use location tagging)
      // const locationPermission =
      //   Platform.OS === 'ios'
      //     ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
      //     : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
      //
      // const locationResult = await request(locationPermission);
      // if (locationResult === RESULTS.BLOCKED || locationResult === RESULTS.DENIED) {
      //   Alert.alert(
      //     'Location Permission Required',
      //     'Please enable location access to tag your stories or posts.',
      //     [
      //       { text: 'Cancel', style: 'cancel' },
      //       { text: 'Open Settings', onPress: () => openSettings() },
      //     ]
      //   );
      // }
    } catch (error) {
      console.error('Permission request error:', error);
    }
  };
  useEffect(() => {
    console.log('token', token);
    const fetchStories = async () => {
      console.log('token');
      try {
        const response = await axios.get(`${BASE_URL}story/visible`, {
          headers: {Authorization: `Bearer ${token}`},
        });
        console.log('tried', response);
        setVisibleStories(response.data?.stories || []);
      } catch (error) {
        console.log(error);
      }
    };
    fetchStories();
    requestAppPermissions();
  }, []);

  const handleAddStory = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'mixed',
        selectionLimit: 1,
      });

      if (result.didCancel || !result.assets?.[0]) return;

      const file = result.assets[0];
      const contentType = file.type?.includes('video') ? 'video' : 'image';

      const response = await uploadUserStory(file, contentType, '');

      if (response.status === 201) {
        showMessage({
          message: 'Story submitted successfully!',
          type: 'success',
        });
      } else {
        throw new Error(response.data?.error || 'Upload failed');
      }
    } catch (error) {
      console.error('Story upload error:', error.message);
      showMessage({
        message: 'Failed to upload story',
        description: error.message,
        type: 'danger',
      });
    }
  };

  return (
    <View style={styles.safeArea}>
      <GradientHeader />
      <View style={styles.headerWrapper}>
        <Text style={styles.headerText}>Aharada Education</Text>
        <TouchableOpacity onPress={() => handleNavigate('NotificationScreen')}>
          <Icon name="notifications-outline" size={22} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.storiesWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity
              style={styles.storyItem}
              onPress={() => handleNavigate('AddStoryScreen')}>
              <View style={styles.postStoryBox}>
                <Image
                  source={require('../../../assets/images/addPost.png')}
                  style={styles.addStoryBackgroundImage}
                />
                <View style={styles.profileWithPlus}>
                  <Image
                    source={{
                      uri: 'https://randomuser.me/api/portraits/men/1.jpg',
                    }}
                    style={styles.profileImage}
                  />
                  <View style={styles.plusCircle}>
                    <Icon name="plus" size={12} color="#fff" />
                  </View>
                </View>
              </View>
              <Text style={styles.storyLabel}>Post your story</Text>
            </TouchableOpacity>

            {visibleStories.map((story, idx) => (
              <TouchableOpacity
                key={story._id}
                style={styles.storyItem}
                onPress={() => navigation.navigate('FullStoryScreen', {story})}>
                <View style={styles.userStoryBox}>
                  <Image
                    source={{uri: story.contentUrl}}
                    style={styles.storyBackgroundImage}
                  />

                  <View style={styles.profileContainer}>
                    <Image
                      source={{uri: story.postedByUser?.profileImage}}
                      style={styles.profileImage}
                    />
                  </View>
                </View>
                <Text style={styles.storyLabel}>
                  {story.postedByUser?.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.featuresWrapper}>
          {[
            {
              title: 'Campus Life',
              screen: 'CampusScreen',
              image: require('../../../assets/images/CampusLife.png'),
            },
            {
              title: 'Offered Scholarships',
              screen: 'ScholarshipsScreen',
              image: require('../../../assets/images/offeredScolarships.png'),
            },
            {
              title: 'Our Departments',
              screen: 'DepartmentsScreen',
              image: require('../../../assets/images/ourDepartments.png'),
            },
            {
              title: 'Get Admissions',
              screen: 'Admissions',
              image: require('../../../assets/images/getAdmissions.png'),
            },
          ].map((item, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={() => handleNavigate(item.screen)}
              style={styles.featureImageWrapper}>
              <Image
                source={item.image}
                style={styles.featureImage}
                resizeMode="cover"
              />
            </TouchableOpacity>
          ))}
        </View>

        <Image
          source={require('../../../assets/images/banner1.png')}
          style={styles.banner}
          resizeMode="cover"
        />
        <Image
          source={require('../../../assets/images/banner2.png')}
          style={styles.banner}
          resizeMode="cover"
        />
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

// (All styles remain unchanged — you can keep using what you shared above)

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    // backgroundColor: '#fff',
    paddingTop: hp('5%'),
  },
  headerWrapper: {
    paddingHorizontal: wp('5%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  headerText: {
    fontSize: wp('6%'),
    fontWeight: 'bold',
    color: '#004A79',
  },
  storiesWrapper: {
    paddingLeft: wp('5%'),
    marginBottom: hp('3%'),
  },
  storyItem: {
    alignItems: 'center',
    marginRight: wp('5%'),
  },
  postCircle: {
    width: wp('18%'),
    height: wp('18%'),
    backgroundColor: '#D4EDFF',
    borderRadius: wp('9%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyAvatar: {
    width: wp('20%'),
    height: wp('20%'),
    borderRadius: wp('9%'),
  },
  featuresWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: wp('5%'),
    marginBottom: hp('1%'),
  },
  featureImageWrapper: {
    width: '47%',
    height: '20%',
    aspectRatio: 1.1,
    marginBottom: hp('1%'),
    borderRadius: wp('3%'),
    overflow: 'hidden',
  },
  featureImage: {
    width: '100%',
    height: '80%',
  },
  banner: {
    marginHorizontal: wp('5%'),
    width: '90%',
    height: hp('20%'),
    marginBottom: hp('2%'),
    borderRadius: wp('3%'),
  },
  storyBoxWrapper: {
    width: wp('18%'),
    height: wp('10%'),
    marginBottom: hp('1%'),
    position: 'relative',
  },

  storyUploadBox: {
    width: '100%',
    height: '80%',
    backgroundColor: '#D4EDFF',
    borderRadius: wp('3%'),
    justifyContent: 'center',
    alignItems: 'center',
  },

  storyOverlayAvatar: {
    width: wp('7%'),
    height: wp('7%'),
    borderRadius: wp('3.5%'),
    borderWidth: 2,
    borderColor: '#fff',
    position: 'absolute',
    bottom: -wp('2%'),
    right: -wp('2%'),
  },
  storyBox: {
    width: wp('18%'),
    height: wp('22%'),
    position: 'relative',
    marginBottom: hp('1%'),
  },

  storyPreviewBox: {
    width: '100%',
    height: '100%',
    borderRadius: wp('4%'),
    backgroundColor: '#D4EDFF',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  storyAvatarSmall: {
    width: wp('7%'),
    height: wp('7%'),
    borderRadius: wp('3.5%'),
    borderWidth: 2,
    borderColor: '#fff',
    position: 'absolute',
    bottom: -wp('2%'),
    right: -wp('2%'),
  },

  postStoryBox: {
    width: wp('25%'),
    height: wp('35%'),
    backgroundColor: '#fff',
    borderRadius: wp('4%'),
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: wp('4%'),
    position: 'relative',
    // shadowColor: '#000',
    // shadowOpacity: 0.05,
    // shadowOffset: { width: 0, height: 2 },
    // shadowRadius: 4,
    // elevation: 3,
  },

  layeredPreview: {
    position: 'absolute',
    top: wp('6%'),
  },

  layerBack: {
    width: wp('14%'),
    height: wp('14%'),
    backgroundColor: '#BEE9FF',
    borderRadius: wp('2%'),
    position: 'absolute',
    left: wp('2%'),
  },

  layerFront: {
    width: wp('14%'),
    height: wp('14%'),
    backgroundColor: '#BEE9FF',
    borderRadius: wp('2%'),
    zIndex: 1,
  },

  profileWithPlus: {
    position: 'absolute',
    bottom: wp('4%'),
    alignItems: 'center',
  },

  profileImage: {
    width: wp('10%'),
    height: wp('10%'),
    borderRadius: wp('5%'),
    // borderWidth: 2,
    // borderColor: '#fff',
  },

  plusCircle: {
    position: 'absolute',
    bottom: -wp('1%'),
    right: -wp('1%'),
    backgroundColor: '#004A79',
    width: wp('4.5%'),
    height: wp('4.5%'),
    borderRadius: wp('2.25%'),
    justifyContent: 'center',
    alignItems: 'center',
  },

  userStoryBox: {
    width: wp('25%'),
    height: wp('35%'),
    borderRadius: wp('4%'),
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#eee',
  },

  storyBackgroundImage: {
    width: '100%',
    height: '100%',
  },
  addStoryBackgroundImage: {
    width: '30%',
    height: '30%',
    marginBottom: hp('3%'),
  },
  profileContainer: {
    position: 'absolute',
    bottom: wp('4%'),
    alignSelf: 'center',
    borderRadius: wp('6%'),
    padding: 2,
    backgroundColor: '#fff',
  },

  storyLabel: {
    fontSize: wp('3.2%'),
    color: '#000',
    marginTop: hp('0.5%'),
    textAlign: 'center',
  },
});
