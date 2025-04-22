import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import GradientHeader from '../../../components/LinearGradient';

const { width, height } = Dimensions.get('window');

const departmentData = [
  {
    id: '1',
    title: 'School of Engineering & Technology',
    description: 'This department prepares students for cutting-edge technology careers.',
    image: require('../../../assets/images/dcard1.png'),
  },
  {
    id: '2',
    title: 'School of Commerce & Management',
    description: 'Focusing on business strategies, it builds economic and leadership skills.',
    image: require('../../../assets/images/dcard2.png'),
  },
  {
    id: '3',
    title: 'School of Basic Science',
    description: 'Focuses on interdisciplinary scientific principles and core fundamentals.',
    image: require('../../../assets/images/dcard3.png'),
  },
  {
    id: '4',
    title: 'School of Arts & Humanities',
    description: 'Courses in literature, history, media, and more—nurturing creativity.',
    image: require('../../../assets/images/dcard4.png'),
  },
];

const DepartmentsScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <GradientHeader/>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#004A79" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Departments</Text>
        <TouchableOpacity>
          {/* <Icon name="bell" size={22} color="#004A79" /> */}
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Intro */}
        <Text style={styles.title}>Discover our Diverse Departments</Text>
        <Text style={styles.subtitle}>
          At Aharada Education, we provide a variety of academic programs designed to give students
          the knowledge and skills they need for success.
        </Text>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>10+</Text>
            <Text style={styles.statLabel}>Courses</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>10000+</Text>
            <Text style={styles.statLabel}>Students</Text>
          </View>
        </View>

        {/* Department Cards */}
        {departmentData.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={item.image} style={styles.cardImage} />
            {/* <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDesc}>{item.description}</Text>
            </View> */}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1},
  header: {
    paddingVertical: height * 0.025,
    paddingHorizontal: width * 0.05,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: width * 0.05,
    fontWeight: '700',
    color: '#004A79',
  },
  scrollContent: {
    paddingHorizontal: width * 0.05,
    paddingBottom: height * 0.1,
  },
  title: {
    fontSize: width * 0.08,
    fontWeight: '700',
    color: '#002B5B',
    marginTop: height * 0.01,
    marginBottom: height * 0.008,
  },
  subtitle: {
    fontSize: width * 0.038,
    color: '#444',
    marginBottom: height * 0.03,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: height * 0.03,
  },
  statItem: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    width: width * 0.42,
    alignItems: 'center',
  },
  statValue: {
    fontSize: width * 0.05,
    fontWeight: 'bold',
    color: '#004A79',
  },
  statLabel: {
    fontSize: width * 0.035,
    color: '#333',
  },
  card: {
    flexDirection: 'row',
    // backgroundColor: '#f7f9fc',
    borderRadius: 12,
    marginBottom: height * 0.025,
    overflow: 'hidden',
  },
  cardImage: {
    width: width * 0.9,
    height: width * 0.37,
    // resizeMode: 'contain',
    marginHorizontal: 5,
  },
  cardText: {
    flex: 1,
    justifyContent: 'center',
    paddingRight: 12,
  },
  cardTitle: {
    fontSize: width * 0.045,
    fontWeight: '700',
    color: '#000',
  },
  cardDesc: {
    fontSize: width * 0.036,
    color: '#555',
    marginTop: 4,
  },
});

export default DepartmentsScreen;
