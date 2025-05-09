import React, {useEffect, useState} from 'react';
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
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import axios from 'axios';
import GradientHeader from '../../../components/LinearGradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {BASE_URL} from '../../../config/url';

const {width, height} = Dimensions.get('window');
const defaultImage = 'https://cdn-icons-png.flaticon.com/512/149/149071.png'; // placeholder

const MentorsScreen = () => {
  const navigation = useNavigation();
  const [mentorsData, setMentorsData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMentors = async () => {
    try {
      const token = await AsyncStorage.getItem('token'); // Your key might differ
      console.log('tokenmm', token);
      const res = await axios.get(`${BASE_URL}mentors`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setMentorsData(res.data?.data || []);
    } catch (error) {
      console.error('Failed to fetch mentors:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMentors();
  }, []);

  const renderMentor = ({item}) => (
    <View style={styles.card}>
      <Image source={{uri: item.image || defaultImage}} style={styles.avatar} />
      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>

        <View style={styles.row}>
          <Icon name="school-outline" size={16} color="#555" />
          <Text style={styles.course}>
            {item.education?.degree}, {item.education?.field}
          </Text>
        </View>

        <View style={styles.row}>
          <Icon name="calendar-outline" size={16} color="#555" />
          <Text style={styles.course}>
            {item.education?.startYear} - {item.education?.endYear}
          </Text>
        </View>

        <View style={styles.row}>
          <Icon name="briefcase-outline" size={16} color="#555" />
          <Text style={styles.designation} numberOfLines={1}>
            {item.currentPosition?.title}, {item.currentPosition?.company}
          </Text>
        </View>
      </View>
    </View>
  );
  return (
    <SafeAreaView style={styles.safeArea}>
      <GradientHeader />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Your Mentors</Text>
        <Icon name="notifications-outline" size={22} color="#000" />
      </View>

      <FlatList
        data={mentorsData}
        keyExtractor={item => item._id}
        renderItem={renderMentor}
        contentContainerStyle={{
          paddingBottom: height * 0.1,
          marginTop: height * 0.05,
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          loading ? null : (
            <Text style={{textAlign: 'center', marginTop: 40}}>
              No mentors found
            </Text>
          )
        }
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
    borderRadius: wp('4%'),
    marginHorizontal: wp('4%'),
    marginBottom: hp('1.8%'),
    padding: wp('4%'),
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: wp('22%'),
    height: wp('22%'),
    borderRadius: wp('2%'),
    marginRight: wp('4%'),
    // borderWidth: 1,
    // borderColor: '#eee',
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: wp('4.2%'),
    fontWeight: '700',
    color: '#222',
    marginBottom: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  course: {
    fontSize: wp('3.5%'),
    color: '#555',
    marginLeft: 6,
  },
  designation: {
    fontSize: wp('3.5%'),
    color: '#888',
    marginLeft: 6,
    marginTop: 1,
  },
});

export default MentorsScreen;
