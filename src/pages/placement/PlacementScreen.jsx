import React, {useRef, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
  SafeAreaView,
  Animated,
} from 'react-native';
import GradientHeader from '../../components/LinearGradient';

const {width, height} = Dimensions.get('window');

const bannerData = [
  {id: '1', image: require('../../assets/images/placementBanner1.png')},
  {id: '2', image: require('../../assets/images/placementBanner1.png')},
  {id: '3', image: require('../../assets/images/placementBanner1.png')},
];

const recruiter1 = [
  {
    id: '1',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Netflix_logo.svg/1200px-Netflix_logo.svg.png',
  },
  {
    id: '2',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSaEMwfL3sYADsdq8Oika7y5SCRGYqspM1Pw&s',
  },
  {
    id: '3',
    logo: 'https://mapemond.com/wp-content/uploads/2019/05/Blog-1-1.png',
  },
  {
    id: '4',
    logo: 'https://static.dezeen.com/uploads/2021/11/meta-facebook-rebranding-name-news_dezeen_2364_col_hero2.jpg',
  },
  {
    id: '5',
    logo: 'https://i.pinimg.com/736x/54/2f/00/542f00ae4cf7c385dadb921e739432c9.jpg',
  },
  {
    id: '6',
    logo: 'https://static.vecteezy.com/system/resources/previews/014/018/563/non_2x/amazon-logo-on-transparent-background-free-vector.jpg',
  },
];
const recruiter2 = [
  {
    id: '1',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCJAU2kKzC06HGiJK_evOgtIO6V7gzWzCuww&s',
  },
  {
    id: '2',
    logo: 'https://1000logos.net/wp-content/uploads/2020/08/Infosys-Logo.jpg',
  },
  {
    id: '3',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTPAWYqoR1E-YMPwd869I0X2WuToOjTrPXgQ&s',
  },
  {
    id: '4',
    logo: 'https://static.dezeen.com/uploads/2021/11/meta-facebook-rebranding-name-news_dezeen_2364_col_hero2.jpg',
  },
  {
    id: '5',
    logo: 'https://i.pinimg.com/736x/54/2f/00/542f00ae4cf7c385dadb921e739432c9.jpg',
  },
  {
    id: '6',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzac8b2HE_gybK-u6G3OpFYrEbZvxT6biqSA&s',
  },
];

const placements = [
  {
    id: '1',
    title: 'Customer Success Manager',
    company: 'ExinCare',
    location: 'All India',
    salary: 'INR 66,000 per month',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCJAU2kKzC06HGiJK_evOgtIO6V7gzWzCuww&s',
  },
  {
    id: '2',
    title: 'Data Analyst',
    company: 'DataMart',
    location: 'Remote',
    salary: 'INR 85,000 per month',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTPAWYqoR1E-YMPwd869I0X2WuToOjTrPXgQ&s',
  },
  {
    id: '3',
    title: 'Customer Success Manager',
    company: 'ExinCare',
    location: 'All India',
    salary: 'INR 66,000 per month',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCJAU2kKzC06HGiJK_evOgtIO6V7gzWzCuww&s',
  },
  {
    id: '4',
    title: 'Data Analyst',
    company: 'DataMart',
    location: 'Remote',
    salary: 'INR 85,000 per month',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTPAWYqoR1E-YMPwd869I0X2WuToOjTrPXgQ&s',
  },
];

const PlacementScreen = () => {
  const scrollX = useRef(new Animated.Value(0)).current;
  const bannerFlatListRef = useRef < FlatList > null;
  const [bannerIndex, setBannerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBannerIndex(prev => {
        const next = (prev + 1) % bannerData.length;
        bannerFlatListRef.current?.scrollToIndex({index: next, animated: true});
        return next;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <GradientHeader />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Placements</Text>
        </View>

        {/* Success Banner */}
        {/* Success Banner */}
        <View style={styles.successBanner}>
          <Image
            source={require('../../assets/images/successImage.png')} // 👈 adjust the path as needed
            style={styles.successImage}
            resizeMode="contain"
          />
        </View>

        {/* Stats & Report */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>1415</Text>
            <Text style={styles.statLabel}>Total Placements</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>2384</Text>
            <Text style={styles.statLabel}>Total Opportunities</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.reportButton}>
          <Text style={styles.reportText}>Placement report 2024</Text>
        </TouchableOpacity>

        {/* Banner Carousel */}
        <FlatList
          ref={bannerFlatListRef}
          horizontal
          data={bannerData}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <Image source={item.image} style={styles.bannerImage} />
          )}
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          onScroll={Animated.event(
            [{nativeEvent: {contentOffset: {x: scrollX}}}],
            {useNativeDriver: false},
          )}
        />

        {/* Recruiters */}
        <Text style={styles.sectionTitle}>Our Recruiters</Text>
        <FlatList
          ref={bannerFlatListRef}
          horizontal
          data={recruiter1}
          keyExtractor={item => item.id}
          numColumns={1}
          renderItem={({item}) => (
            <View style={styles.recruiterBox}>
              <Image source={{uri: item.logo}} style={styles.recruiterLogo} />
            </View>
          )}
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          onScroll={Animated.event(
            [{nativeEvent: {contentOffset: {x: scrollX}}}],
            {useNativeDriver: false},
          )}
        />
        <FlatList
          ref={bannerFlatListRef}
          horizontal
          data={recruiter2}
          keyExtractor={item => item.id}
          numColumns={1}
          renderItem={({item}) => (
            <View style={styles.recruiterBox}>
              <Image source={{uri: item.logo}} style={styles.recruiterLogo} />
            </View>
          )}
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          onScroll={Animated.event(
            [{nativeEvent: {contentOffset: {x: scrollX}}}],
            {useNativeDriver: false},
          )}
        />

        {/* Placements */}
        <FlatList
          data={placements}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <View style={styles.placementCard}>
              <View style={styles.placementInfo}>
                <Text style={styles.placementTitle}>{item.title}</Text>
                <Text style={styles.placementCompany}>{item.company}</Text>
                <Text style={styles.placementLocation}>{item.location}</Text>
                <Text style={styles.placementSalary}>{item.salary}</Text>
              </View>
              <Image source={{uri: item.logo}} style={styles.companyLogo} />
            </View>
          )}
          scrollEnabled={false}
          contentContainerStyle={{paddingBottom: 80}}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {flex: 1},
  header: {
    padding: width * 0.05,
    paddingHorizontal: width * 0.34,
  },
  headerText: {
    fontSize: width * 0.06,
    fontWeight: '700',
    color: '#002B5B',
  },
  successBanner: {
    // paddingHorizontal: width * 0.05,
    // paddingTop: height * 0.02,
  },
  successTitle: {
    fontSize: width * 0.05,
    fontWeight: '600',
    color: '#002B5B',
  },
  successSubtitle: {
    fontSize: width * 0.035,
    color: '#666',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: height * 0.02,
  },
  statBox: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: width * 0.055,
    fontWeight: '700',
    color: '#002B5B',
  },
  statLabel: {
    fontSize: width * 0.035,
    color: '#888',
  },
  reportButton: {
    marginHorizontal: width * 0.1,
    marginVertical: height * 0.015,
    backgroundColor: '#074872',
    paddingVertical: height * 0.02,
    paddingHorizontal: width * 0.05,
    width: width * 0.8,
    borderRadius: 40,
    alignItems: 'center',
  },
  reportText: {
    color: '#fff',
    fontSize: width * 0.038,
    fontWeight: '600',
  },
  bannerImage: {
    width,
    height: height * 0.22,
    resizeMode: 'cover',
  },
  sectionTitle: {
    fontSize: width * 0.05,
    fontWeight: '600',
    color: '#002B5B',
    marginTop: height * 0.03,
    marginHorizontal: width * 0.05,
  },
  recruiterBox: {
    width: width / 3,
    height: height * 0.08,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recruiterLogo: {
    width: width * 0.2,
    height: height * 0.05,
    resizeMode: 'contain',
    borderRadius: 8,
  },
  placementCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    padding: 12,
    marginHorizontal: width * 0.05,
    marginTop: height * 0.02,
    alignItems: 'center',
  },
  placementInfo: {
    width: '75%',
  },
  placementTitle: {
    fontSize: width * 0.045,
    fontWeight: '600',
    color: '#000',
  },
  placementCompany: {
    fontSize: width * 0.038,
    color: '#444',
    marginVertical: 2,
  },
  placementLocation: {
    fontSize: width * 0.035,
    color: '#777',
  },
  placementSalary: {
    fontSize: width * 0.038,
    color: '#074872',
    fontWeight: '600',
    marginTop: 4,
  },
  companyLogo: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  successImage: {
    width: width * 1,
    height: height * 0.22,
    alignSelf: 'center',
  },
});

export default PlacementScreen;
