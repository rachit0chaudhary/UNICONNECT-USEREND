import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import GradientHeader from '../../../components/LinearGradient';


const HomeScreen = () => {
  const navigation = useNavigation();

  const handleNavigate = (screen: string) => {
    if (screen === 'Admissions') {
      Linking.openURL('https://aharadaedu.in/');
    } else {
      navigation.navigate(screen as never);
    }
  };

  return (
    <View style={styles.safeArea}>
      {/* Header */}
      <GradientHeader/>
      <View style={styles.headerWrapper}>
        <Text style={styles.headerText}>Aharada Education</Text>
        <TouchableOpacity onPress={() => handleNavigate('NotificationScreen')}>
           <Icon name="notifications-outline" size={22} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Stories Section */}
        <View style={styles.storiesWrapper}>
  <ScrollView horizontal showsHorizontalScrollIndicator={false}>
    {/* Post your story */}
    <TouchableOpacity style={styles.storyItem}>
      <View style={styles.postStoryBox}>
        {/* <View style={styles.layeredPreview}>
          <View style={styles.layerBack} />
          <View style={styles.layerFront} />
        </View> */}
      <Image
  source={require('../../../assets/images/addPost.png')}
  style={styles.addStoryBackgroundImage}
/>

        <View style={styles.profileWithPlus}>
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }}
            style={styles.profileImage}
          />
          <View style={styles.plusCircle}>
            <Icon name="plus" size={12} color="#fff" />
          </View>
        </View>
      </View>
      <Text style={styles.storyLabel}>Post your story</Text>
    </TouchableOpacity>

    {/* User Stories */}
    {[3, 4, 5,6,7].map((id, idx) => (
      <TouchableOpacity key={idx} style={styles.storyItem}>
        <View style={styles.userStoryBox}>
          <Image
            source={{ uri: `https://randomuser.me/api/portraits/men/${id}.jpg` }}
            style={styles.storyBackgroundImage}
          />
          <View style={styles.profileContainer}>
            <Image
              source={{ uri: `https://randomuser.me/api/portraits/men/${id}.jpg` }}
              style={styles.profileImage}
            />
          </View>
        </View>
        <Text style={styles.storyLabel}>Arun Kumar</Text>
      </TouchableOpacity>
    ))}
  </ScrollView>
</View>


        {/* Feature Grid as Images */}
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
              style={styles.featureImageWrapper}
            >
              <Image
                source={item.image}
                style={styles.featureImage}
                resizeMode="cover"
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Banners */}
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
    height: "20%",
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
  },storyBoxWrapper: {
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
  },storyBox: {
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
