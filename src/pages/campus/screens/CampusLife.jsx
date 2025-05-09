import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import GradientHeader from '../../../components/LinearGradient';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {BASE_URL} from '../../../config/url';

const ImageSlider = ({images}) => {
  const flatListRef = React.useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      const nextIndex = (currentIndex + 1) % images.length;
      setCurrentIndex(nextIndex);
      flatListRef.current?.scrollToIndex({index: nextIndex, animated: true});
    }, 3000); // 3 seconds

    return () => clearInterval(intervalId);
  }, [currentIndex, images.length]);

  return (
    <FlatList
      ref={flatListRef}
      data={images}
      horizontal
      keyExtractor={(item, index) => index.toString()}
      showsHorizontalScrollIndicator={false}
      pagingEnabled
      renderItem={({item}) => (
        <Image source={{uri: item}} style={styles.image} resizeMode="cover" />
      )}
    />
  );
};
const CampusScreen = () => {
  const navigation = useNavigation();
  const [colleges, setColleges] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchColleges = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const response = await axios.get(`${BASE_URL}catalogs`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = response?.data?.data || [];
      console.log('data', data);
      const formatted = data.map(item => ({
        id: item._id,
        name: item.name,
        program: `${item.departments?.[0]?.programs?.[0]?.name || ''} | Est. ${
          item.establishedYear
        }`,
        courses: `${item.departments?.length || 0}+ Departments`,
        departments: item.departments,
        certs: `${item.departments?.[0]?.programs?.length || 0}+ Programs`,
        fees: 'Contact for Fees',
        images:
          item.images?.length > 0
            ? item.images
            : ['https://cdn-icons-png.flaticon.com/512/3135/3135715.png'],
      }));

      setColleges(formatted);
    } catch (err) {
      console.error('Failed to fetch campuses:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, []);

  const handleExplore = campus => {
    navigation.navigate('CampusDetailScreen', {campus});
  };

  return (
    <SafeAreaView style={styles.container}>
      <GradientHeader />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#004A79" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Campus Tie-Ups</Text>
        <TouchableOpacity>
          {/* <Icon name="notifications-outline" size={22} color="#000" /> */}
        </TouchableOpacity>
      </View>

      {/* Body */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {colleges.map(college => (
          <View key={college.id} style={styles.card}>
            <ImageSlider images={college.images} />
            <View style={styles.cardContent}>
              <Text style={styles.collegeName}>{college.name}</Text>
              <Text style={styles.program}>{college.program}</Text>
              <Text style={styles.blueText}>✔ {college.courses}</Text>
              <Text style={styles.blueText}>✔ {college.certs}</Text>

              <View style={styles.cardFooter}>
                <View>
                  <Text style={styles.fees}>{college.fees}</Text>
                </View>
                <TouchableOpacity
                  style={styles.exploreButton}
                  onPress={() => handleExplore(college)}>
                  <Text style={styles.exploreText}>Explore</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp('5%'),
    paddingVertical: hp('2.2%'),
  },
  headerTitle: {
    fontSize: wp('5%'),
    fontWeight: '700',
    color: '#004A79',
  },
  scrollContent: {
    padding: wp('4%'),
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: wp('3%'),
    marginBottom: hp('2%'),
    overflow: 'hidden',
  },
  image: {
    width: wp('92%'), // or Dimensions.get('window').width if preferred

    height: hp('20%'),
  },
  cardContent: {
    padding: wp('4%'),
  },
  collegeName: {
    fontSize: wp('4.5%'),
    fontWeight: '700',
    color: '#000',
    marginBottom: hp('0.5%'),
  },
  program: {
    fontSize: wp('3.5%'),
    color: '#666',
    marginBottom: hp('1%'),
  },
  blueText: {
    color: '#007AFF',
    fontSize: wp('3.5%'),
    marginBottom: hp('0.5%'),
  },
  cardFooter: {
    marginTop: hp('1.5%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  feesLabel: {
    fontSize: wp('3.2%'),
    color: '#888',
  },
  fees: {
    fontSize: wp('4.5%'),
    fontWeight: 'bold',
    color: '#000',
  },
  exploreButton: {
    backgroundColor: '#004A79',
    paddingVertical: hp('1%'),
    paddingHorizontal: wp('6%'),
    borderRadius: wp('3%'),
  },
  exploreText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: wp('3.5%'),
  },
});

export default CampusScreen;
