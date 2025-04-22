import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Ionicons';
import GradientHeader from '../../../components/LinearGradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const { width, height } = Dimensions.get('window');

type RootStackParamList = {
  Profile: undefined;
};

type Mentor = {
  id: string;
  name: string;
  profilePic: string;
  course: string;
  year: string;
  designation: string;
};

const mentorsData: Mentor[] = [
  {
    id: '1',
    name: 'Arun Kumar',
    profilePic: 'https://randomuser.me/api/portraits/women/44.jpg',
    course: 'B. Tech, CSE',
    year: '2020-26',
    designation: 'Customer Care Executive, Airtel',
  },
  {
    id: '2',
    name: 'Sara Thompson',
    profilePic: 'https://randomuser.me/api/portraits/women/55.jpg',
    course: 'MBA',
    year: '2018-22',
    designation: 'Marketing Manager, Google',
  },
  {
    id: '3',
    name: 'Michael Nguyen',
    profilePic: 'https://randomuser.me/api/portraits/men/72.jpg',
    course: 'BSc, Eco',
    year: '2019-25',
    designation: 'Financial Analyst, JP Morgan',
  },
  {
    id: '4',
    name: 'Emily Rodriguez',
    profilePic: 'https://randomuser.me/api/portraits/women/65.jpg',
    course: 'Psychology',
    year: '2017-23',
    designation: 'Clinical Psychologist, Private Practice',
  },
  {
    id: '5',
    name: 'Daniel Lee',
    profilePic: 'https://randomuser.me/api/portraits/men/45.jpg',
    course: 'BFA, GD',
    year: '2020-26',
    designation: 'Art Director, Apple',
  },{
    id: '6',
    name: 'Arun Kumar',
    profilePic: 'https://randomuser.me/api/portraits/women/44.jpg',
    course: 'B. Tech, CSE',
    year: '2020-26',
    designation: 'Customer Care Executive, Airtel',
  },
  {
    id: '7',
    name: 'Sara Thompson',
    profilePic: 'https://randomuser.me/api/portraits/women/55.jpg',
    course: 'MBA',
    year: '2018-22',
    designation: 'Marketing Manager, Google',
  },
  {
    id: '8',
    name: 'Michael Nguyen',
    profilePic: 'https://randomuser.me/api/portraits/men/72.jpg',
    course: 'BSc, Eco',
    year: '2019-25',
    designation: 'Financial Analyst, JP Morgan',
  },
  {
    id: '9',
    name: 'Emily Rodriguez',
    profilePic: 'https://randomuser.me/api/portraits/women/65.jpg',
    course: 'Psychology',
    year: '2017-23',
    designation: 'Clinical Psychologist, Private Practice',
  },
  {
    id: '10',
    name: 'Daniel Lee',
    profilePic: 'https://randomuser.me/api/portraits/men/45.jpg',
    course: 'BFA, GD',
    year: '2020-26',
    designation: 'Art Director, Apple',
  },
];

const MentorsScreen: React.FC = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const renderMentor = ({ item }: { item: Mentor }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.profilePic }} style={styles.avatar} />
      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.course}>{item.course} • {item.year}</Text>
        <Text style={styles.designation} numberOfLines={1}>{item.designation}</Text>
      </View>
    </View>
  );

  const handleNavigate = (screen: string) => {

      navigation.navigate(screen as never);
    
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <GradientHeader/>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Your Mentors</Text>
        <Icon name="notifications-outline" size={22} color="#000" />
      </View>

      {/* Mentor List */}
      <FlatList
        data={mentorsData}
        keyExtractor={(item) => item.id}
        renderItem={renderMentor}
        contentContainerStyle={{ paddingBottom: height * 0.1,marginTop: height * 0.05 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
    paddingTop: height * 0.02,
    paddingBottom: height * 0.015,
  },
  title: {
    fontSize: width * 0.05,
    fontWeight: '700',
    color: '#002B5B',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: wp('5%'),
    marginHorizontal: wp('4%'),
    marginBottom: hp('2%'),
    padding: wp('4%'),
    flexDirection: 'row',
  },
  avatar: {
    width: wp('24%'),
    height: wp('24%'),
    borderRadius: wp('2%'),
    marginRight: wp('4%'),
  },
  details: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: width * 0.045,
    fontWeight: '700',
    color: '#000',
  },
  course: {
    fontSize: width * 0.035,
    color: '#555',
    marginVertical: 2,
  },
  designation: {
    fontSize: width * 0.035,
    color: '#888',
  },
});

export default MentorsScreen;
