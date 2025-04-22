import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';
import GradientHeader from '../../../components/LinearGradient';

const colleges = [
  {
    id: 1,
    name: 'Symbiosis University, Noida',
    program: 'M Tech Programs | NAAC A++',
    courses: '8+ Professional courses',
    certs: 'Advanced Certifications',
    fees: '₹3.00 Lakhs',
    image: { uri: 'https://iimtu.edu.in/blog/wp-content/uploads/2022/10/PHOTO-2022-07-10-21-47-52.jpg' },
    
  },
  {
    id: 2,
    name: 'Noida University, Delhi',
    program: 'MBA Programs | UGC A++',
    courses: '8+ Professional courses',
    certs: 'Advanced Certifications',
    fees: '₹5.00 Lakhs',
    image: { uri: 'https://spiderimg.amarujala.com/assets/images/2020/06/27/750x506/sage-university_1593237922.jpeg' },
  },
];

const CampusScreen = () => {
  const navigation = useNavigation();

  const handleExplore = (collegeId) => {
    navigation.navigate('CampusDetail', { id: collegeId });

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
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {colleges.map((college) => (
          <View key={college.id} style={styles.card}>
            <Image source={college.image} style={styles.image} resizeMode="cover" />
            <View style={styles.cardContent}>
              <Text style={styles.collegeName}>{college.name}</Text>
              <Text style={styles.program}>{college.program}</Text>
              <Text style={styles.blueText}>✔ {college.courses}</Text>
              <Text style={styles.blueText}>✔ {college.certs}</Text>

              <View style={styles.cardFooter}>
                <View>
                  <Text style={styles.feesLabel}>Total Fees</Text>
                  <Text style={styles.fees}>{college.fees}</Text>
                </View>
                <TouchableOpacity
                  style={styles.exploreButton}
                  onPress={() => handleExplore(college.id)}
                >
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
    //   backgroundColor: '#F5F7FA',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: wp('5%'),
      paddingVertical: hp('2.2%'),
    //   backgroundColor: '#fff',
    //   borderBottomWidth: 1,
    //   borderColor: '#eee',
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
    //   shadowColor: '#000',
    //   shadowOpacity: 0.05,
    //   shadowOffset: { width: 0, height: 2 },
    //   shadowRadius: 4,
    //   elevation: 2,
    },
    image: {
      width: '100%',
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
