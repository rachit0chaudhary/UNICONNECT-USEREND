import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const {width} = Dimensions.get('window');
const staticCertificates = [
  {text: 'NAAC A+', color: '#ff5c00', bgColor: '#FF5C001A'}, // Orange-red
  {text: 'ISO Certified', color: '#2ECC71', bgColor: '#39C4241A'}, // Green
  {text: 'Affiliated to AKTU', color: '#ff57f9', bgColor: '#FF57F91A'}, // Purple
  // Add more if needed
];

const CampusDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {campus} = route.params;

  const flatListRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      const nextIndex = (currentIndex + 1) % campus.images.length;
      setCurrentIndex(nextIndex);
      flatListRef.current?.scrollToIndex({index: nextIndex, animated: true});
    }, 3000);
    return () => clearInterval(intervalId);
  }, [currentIndex, campus.images.length]);
  console.log('campus', campus.departments);
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Image Slider */}
        <View style={styles.sliderContainer}>
          <FlatList
            ref={flatListRef}
            data={campus.images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item}) => (
              <Image source={{uri: item}} style={styles.sliderImage} />
            )}
          />
          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Icon name="chevron-back" size={28} color="#333" />
          </TouchableOpacity>

          {/* Slider Indicators */}
          <View style={styles.indicatorContainer}>
            {campus.images.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.indicator,
                  currentIndex === index && styles.activeIndicator,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Certificates */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.certificateRow}>
          {staticCertificates.map((cert, idx) => (
            <View
              key={idx}
              style={[
                styles.certificateBadge,
                {backgroundColor: cert.bgColor},
              ]}>
              <Text style={[styles.certificateText, {color: cert.color}]}>
                {cert.text}
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{campus.name}</Text>
          <Text style={styles.program}>{campus.program}</Text>

          <View style={styles.metaContainer}>
            <View style={styles.metaRow}>
              <Icon name="calendar-outline" size={16} color="#555" />
              <Text style={styles.metaText}>
                Since {campus.establishedYear}
              </Text>
            </View>
            <View style={styles.metaRow}>
              <Icon name="location-outline" size={16} color="#555" />
              <Text style={styles.metaText}>
                {campus.location || 'Unknown Location'}
              </Text>
            </View>
          </View>

          {/* Fees and Explore */}
          <View style={styles.feesRow}>
            <View>
              <Text style={styles.feesLabel}>Total Fees</Text>
            </View>
            <TouchableOpacity style={styles.exploreButton}>
              <Text style={styles.exploreText}>
                {campus.fees || '₹3.00 Lakhs'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Description */}
          {/* Departments Section */}
          <Text style={styles.sectionTitle}>Departments & Programs</Text>
          {campus.departments?.map((dept, deptIdx) => (
            <View key={deptIdx} style={styles.departmentCard}>
              <Text style={styles.departmentName}>{dept.name}</Text>
              <Text style={styles.departmentHead}>Head: {dept.head}</Text>

              {dept.programs?.map((prog, progIdx) => (
                <View key={progIdx} style={styles.programBox}>
                  <Text style={styles.programName}>{prog.name}</Text>
                  <Text style={styles.programDuration}>
                    Duration: {prog.duration} Years
                  </Text>

                  {prog.courses?.map((course, courseIdx) => (
                    <View key={courseIdx} style={styles.courseItem}>
                      <Text style={styles.courseName}>📘 {course.name}</Text>
                      <Text style={styles.courseCode}>Code: {course.code}</Text>
                      <Text style={styles.courseDesc}>
                        {course.description}
                      </Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#fff'},
  sliderContainer: {position: 'relative'},
  sliderImage: {width: width, height: hp('30%')},
  backButton: {
    position: 'absolute',
    top: 15,
    left: 15,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 6,
    zIndex: 1,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: -20,
  },
  indicator: {
    width: 20,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#ddd',
    marginHorizontal: 3,
  },
  activeIndicator: {
    backgroundColor: '#007AFF',
  },
  certificateContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: wp('4%'),
    marginTop: hp('4%'),
  },
  certificateBadge: {
    // backgroundColor: '#f1f1f1',
    borderRadius: wp('3%'),
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('0.5%'),
    marginRight: 8,
    marginBottom: 8,
  },
  certificateText: {
    fontSize: wp('4.2%'),
    fontWeight: '600',
    color: '#555',
  },
  infoContainer: {
    paddingHorizontal: wp('5%'),
    paddingTop: hp('2%'),
  },
  name: {
    fontSize: wp('5.2%'),
    fontWeight: '700',
    color: '#000',
  },
  program: {
    fontSize: wp('3.8%'),
    color: '#666',
    marginVertical: hp('1%'),
  },
  metaContainer: {
    marginBottom: hp('2%'),
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: hp('0.5%'),
  },
  metaText: {
    fontSize: wp('3.5%'),
    color: '#444',
    marginLeft: 6,
  },
  feesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F2F4F7',
    padding: wp('4%'),
    borderRadius: wp('3%'),
    marginBottom: hp('2%'),
  },
  feesLabel: {
    fontSize: wp('3.5%'),
    color: '#888',
  },
  feesValue: {
    fontSize: wp('4.5%'),
    fontWeight: 'bold',
    color: '#000',
  },
  exploreButton: {
    // backgroundColor: '#004A79',
    paddingHorizontal: wp('6%'),
    paddingVertical: hp('1%'),
    borderRadius: wp('3%'),
  },
  exploreText: {
    color: '#004A79',
    fontWeight: '600',
    fontSize: wp('3.5%'),
  },
  description: {
    fontSize: wp('3.5%'),
    color: '#555',
    lineHeight: 22,
    marginBottom: hp('5%'),
  },
  sectionTitle: {
    fontSize: wp('4.5%'),
    fontWeight: '700',
    color: '#000',
    marginBottom: hp('1.5%'),
  },

  departmentCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: wp('3%'),
    padding: wp('4%'),
    marginBottom: hp('2%'),
  },

  departmentName: {
    fontSize: wp('4%'),
    fontWeight: '600',
    color: '#004A79',
    marginBottom: hp('0.5%'),
  },

  departmentHead: {
    fontSize: wp('3.5%'),
    color: '#666',
    marginBottom: hp('1%'),
  },

  programBox: {
    backgroundColor: '#fff',
    borderRadius: wp('2%'),
    padding: wp('3%'),
    marginBottom: hp('1.5%'),
    borderWidth: 1,
    borderColor: '#E1E8ED',
  },

  programName: {
    fontSize: wp('3.8%'),
    fontWeight: '600',
    color: '#333',
  },

  programDuration: {
    fontSize: wp('3.3%'),
    color: '#666',
    marginBottom: hp('1%'),
  },

  courseItem: {
    marginBottom: hp('1%'),
  },

  courseName: {
    fontSize: wp('3.5%'),
    fontWeight: '500',
    color: '#007AFF',
  },

  courseCode: {
    fontSize: wp('3.2%'),
    color: '#888',
  },

  courseDesc: {
    fontSize: wp('3.2%'),
    color: '#444',
    lineHeight: 18,
  },
  certificateRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: wp('2%'),
    paddingHorizontal: wp('4%'),
    marginTop: hp('4%'),
  },
});

export default CampusDetailScreen;
