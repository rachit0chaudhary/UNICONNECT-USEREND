import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Alert,
  ScrollView,
  Linking
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import GradientHeader from '../../../components/LinearGradient';
import Icon from 'react-native-vector-icons/Ionicons';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const { width, height } = Dimensions.get('window');

type RootStackParamList = {
  Login: undefined;
  EditProfileScreen: undefined;
  ViewProfile: undefined;
  MentorsScreen: undefined;
  ScholarshipsScreen: undefined;
  AchievementsScreen: undefined;
  NoticeBoardScreen: undefined;
  ComplaintsScreen: undefined;
  CampusScreen: undefined;
  NotificationScreen: undefined;
  FAQsContainer: undefined;
};

const user = {
  name: 'Harsh Panchal',
  course: 'B. Tech, CSE',
  year: '2020-26',
  email: 'harsh@aharada.edu.in',
  image: 'https://randomuser.me/api/portraits/men/65.jpg',
};

const options = [
  'Scholarships',
  'Achievements',
  'Notice Board',
  'Complains and grievances',
  'Campuses',
  'Notifications',
  'Help & FAQ',
];

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const handleLogout = () => {
    Alert.alert(
      'Confirm Logout',
      'Are you sure you want to log out?',
      [
        {
          text: 'No',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: () => navigation.replace('Login'),
        },
      ],
      { cancelable: true }
    );
  };

  const handleOptionPress = (item: string) => {
    switch (item) {
      case 'Scholarships':
        navigation.navigate('ScholarshipsScreen');
        break;
      case 'Achievements':
        navigation.navigate('AchievementsScreen');
        break;
      case 'Notice Board':
        navigation.navigate('NoticeBoardScreen');
        break;
      case 'Complains and grievances':
        navigation.navigate('ComplaintsScreen');
        break;
      case 'Campuses':
        navigation.navigate('CampusScreen');
        break;
      case 'Notifications':
        navigation.navigate('NotificationScreen');
        break;
      case 'Help & FAQ':
        navigation.navigate('FAQsContainer');
        break;
      default:
        break;
    }
  };

  const renderOption = ({ item }: { item: string }) => (
    <TouchableOpacity style={styles.optionButton} onPress={() => handleOptionPress(item)}>
      <Text style={styles.optionText}>{item}</Text>
    </TouchableOpacity>
  );
  const handleNavigate = (screen: string) => {
    if (screen === 'Admissions') {
      Linking.openURL('https://aharadaedu.in/');
    } else {
      navigation.navigate(screen as never);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <GradientHeader />
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: height * 0.08 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerWrapper}>
        <Text style={styles.headerText}>Profile</Text>
        <TouchableOpacity onPress={() => handleNavigate('NotificationScreen')}>
           <Icon name="notifications-outline" size={22} color="#000" />
        </TouchableOpacity>
      </View>
        <Text style={styles.name2}>Hello {user.name} 👋</Text>
        {/* User Info */}
        <View style={styles.userInfoRow}>
          <Image source={{ uri: user.image }} style={styles.avatar} />
          <View style={styles.userDetails}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.meta}>
            <Icon name="book" size={14} color="#000" style={styles.icon} />  {user.course}   <Icon name="calendar" size={14} color="#000" style={[styles.icon, { marginLeft: wp('3%') }]} />  {user.year}
            </Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.rowButtons}>
          <TouchableOpacity
            style={styles.outlinedBtn}
            onPress={() => navigation.navigate('EditProfileScreen')}
          >
            <Text style={styles.outlinedText}>Edit Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.filledBtn}
            onPress={() => navigation.navigate('ViewProfile')}
          >
            <Text style={styles.filledText}>View Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Mentors */}
        <TouchableOpacity style={styles.mentorBtn} onPress={() => navigation.navigate('MentorsScreen')}>
        <Image
        style={styles.mentorImage}
    source={require('../../../assets/images/mentorBtn.png')} // 👈 adjust the path as needed
    resizeMode="contain"
  />
        </TouchableOpacity>

        {/* Options List */}
        <View style={styles.optionsHeader}>
        <FlatList
          data={options}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderOption}
          scrollEnabled={false}
          contentContainerStyle={{ marginTop: 4 , }}
        />
           <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
        </View>

        {/* Logout */}
     
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, },
  container: {
    paddingHorizontal: width * 0.05,
    paddingTop: height * 0.02,
  },  headerWrapper: {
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
  },  icon: {
    marginRight: wp('1%'),
    marginTop: hp('2%'),
    paddingTop: hp('20%'),
  },
  title: {
    fontSize: width * 0.06,
    fontWeight: '700',
    color: '#002B5B',
    marginBottom: 20,
    marginHorizontal: width * 0.35,
  },
  userInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },mentorImage:{
    width: width * 0.92,
    height: width * 0.16,
   
  },
  avatar: {
    width: width * 0.2,
    height: width * 0.2,
    borderRadius: width * 0.1,
    marginRight: 12,
  },
  userDetails: {
    flex: 1,
  },
  name: {
    fontSize: width * 0.035,
    fontWeight: '500',
    color: '#002B5B',
  }, name2: {
    fontSize: width * 0.045,
    fontWeight: '600',
    color: '#000',
    marginBottom: height * 0.01,
    marginHorizontal: width * 0.03,
  },
  meta: {
    fontSize: width * 0.035,
    color: '#555',
    marginVertical: 2,
  },
  email: {
    fontSize: width * 0.034,
    color: '#888',
  },
  rowButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: height * 0.025,
  },
  outlinedBtn: {
    borderWidth: 1,
    borderColor: '#002B5B',
    flex: 0.48,
    paddingVertical: height * 0.015,
    borderRadius: 20,
    alignItems: 'center',
  },
  outlinedText: {
    color: '#002B5B',
    fontWeight: '600',
  },
  filledBtn: {
    borderWidth: 1,
    borderColor: '#002B5B',
    flex: 0.48,
    paddingVertical: height * 0.015,
    borderRadius: 20,
    alignItems: 'center',
  },
  filledText: {
    color: '#002B5B',
    fontWeight: '600',
  },
  mentorBtn: {
    backgroundColor: '#E8F0FE',
    
    borderRadius: 10,
    alignItems: 'center',
    marginTop: height * 0.02,
  },
  mentorText: {
    color: '#002B5B',
    fontWeight: '600',
    fontSize: width * 0.042,
  },
  optionButton: {
   
    paddingVertical: height * 0.018,
    paddingHorizontal: 16,
    marginVertical: 6,
    borderRadius: 10,
  },
  optionText: {
    fontSize: width * 0.04,
    fontWeight: '600',
    color: '#000',
  },
  logoutBtn: {
    backgroundColor: '#FFE8E8',
    paddingVertical: height * 0.015,
    borderRadius: 10,
    alignItems: 'center',
    margin: 20,
  },
  logoutText: {
    color: '#D12D2D',
    fontWeight: '600',
    fontSize: width * 0.042,
  },optionsHeader:{
    marginVertical:width* 0.05,
    borderRadius:10,
    paddingHorizontal:width*0.02,
    backgroundColor:"#fff"
  }
});

export default ProfileScreen;
