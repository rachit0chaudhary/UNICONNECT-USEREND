import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();

  const handleNavigate = (screen: string) => {
  console.log('Navigating to', screen);
  };

  return (
    <View style={styles.safeArea}>
      {/* Header */}
      <View style={styles.headerWrapper}>
        <Text style={styles.headerText}>Aharada Education</Text>
        <TouchableOpacity onPress={() => handleNavigate('Notifications')}>
          <Icon name="bell" size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Stories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesWrapper}>
          {/* Post Your Story */}
          <TouchableOpacity style={styles.postStoryCard}>
            <View style={styles.storyUploadBox} />
            <Image
              source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }}
              style={styles.storyAvatar}
            />
            <Text style={styles.storyText}>Post your story</Text>
          </TouchableOpacity>

          {/* User Stories */}
          {[2, 3].map((id) => (
            <TouchableOpacity style={styles.storyCard} key={id}>
              <Image
                source={{ uri: `https://randomuser.me/api/portraits/men/${id}.jpg` }}
                style={styles.storyImage}
              />
              <View style={styles.storyAvatarWrapper}>
                <Image
                  source={{ uri: `https://randomuser.me/api/portraits/men/${id}.jpg` }}
                  style={styles.storyAvatarCircle}
                />
              </View>
              <Text style={styles.storyName}>Arun Kumar</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Feature Cards */}
        <View style={styles.cardGrid}>
          {[
            { title: 'Campus\nLife', icon: 'building', screen: 'CampusLife' },
            { title: 'Offered\nScolarhips', icon: 'award', screen: 'Scholarships' },
            { title: 'Our\nDepartments', icon: 'book', screen: 'Departments' },
            { title: 'Get\nAdmissions', icon: 'id-card', screen: 'Admissions' },
          ].map((item, index) => (
            <TouchableOpacity
              style={styles.featureCard}
              key={index}
              onPress={() => handleNavigate(item.screen)}
            >
              <Icon name="arrow-right-circle" size={20} color="#aaa" style={styles.arrowIcon} />
              <Icon name={item.icon} size={32} color="#004A79" />
              <Text style={styles.featureTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Banners */}
        <Image
          source={require('../../../assets/images/logo.png')}
          style={styles.banner}
          resizeMode="contain"
        />

        <Image
          source={require('../../../assets/images/logo.png')}
          style={styles.banner}
          resizeMode="contain"
        />
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: hp('6%'),
  },
  headerWrapper: {
    paddingHorizontal: wp('6%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp('2%'),
  },
  headerText: {
    fontSize: wp('6%'),
    fontWeight: '700',
    color: '#004A79',
  },
  storiesWrapper: {
    paddingLeft: wp('4%'),
    marginBottom: hp('2%'),
  },
  postStoryCard: {
    alignItems: 'center',
    marginRight: wp('3%'),
  },
  storyUploadBox: {
    width: wp('16%'),
    height: wp('16%'),
    backgroundColor: '#BEE9FF',
    borderRadius: wp('4%'),
    marginBottom: hp('1%'),
  },
  storyAvatar: {
    width: wp('8%'),
    height: wp('8%'),
    borderRadius: wp('4%'),
    position: 'absolute',
    bottom: 10,
    right: 0,
    borderWidth: 2,
    borderColor: '#fff',
  },
  storyText: {
    fontSize: wp('3%'),
    color: '#000',
  },
  storyCard: {
    width: wp('24%'),
    marginRight: wp('3%'),
  },
  storyImage: {
    width: '100%',
    height: wp('32%'),
    borderRadius: wp('4%'),
  },
  storyAvatarWrapper: {
    position: 'absolute',
    top: wp('22%'),
    left: wp('7%'),
  },
  storyAvatarCircle: {
    width: wp('10%'),
    height: wp('10%'),
    borderRadius: wp('5%'),
    borderWidth: 2,
    borderColor: '#fff',
  },
  storyName: {
    textAlign: 'center',
    marginTop: hp('0.5%'),
    fontSize: wp('3.5%'),
    fontWeight: '600',
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: wp('6%'),
    marginBottom: hp('2.5%'),
  },
  featureCard: {
    width: '47%',
    backgroundColor: '#f9f9f9',
    borderRadius: wp('5%'),
    padding: wp('4%'),
    marginBottom: hp('2%'),
  },
  featureTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '700',
    marginTop: hp('1%'),
    color: '#000',
  },
  arrowIcon: {
    alignSelf: 'flex-end',
    marginBottom: hp('1%'),
  },
  banner: {
    width: '100%',
    height: hp('20%'),
    marginBottom: hp('2%'),
  },
});
