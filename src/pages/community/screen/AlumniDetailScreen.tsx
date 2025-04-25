import { useNavigation } from '@react-navigation/native';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { StackNavigationProp } from '@react-navigation/stack';
import GradientHeader from '../../../components/LinearGradient';

type RootStackParamList = {
    AlumniDetail: { alumniId: string };
  };

const { width, height } = Dimensions.get('window');

interface Experience {
  id: string;
  role: string;
  company: string;
  type: string;
  duration: string;
  period: string;
  description: string;
  iconColor: string;
}

interface AlumniDetails {
  id: string;
  name: string;
  profilePic: string;
  course: string;
  passingYear: string;
  company: string;
  designation: string;
  about: string;
  experiences: Experience[];
}

const alumniData: AlumniDetails = {
  id: '1',
  name: 'Riya Sharma',
  profilePic: 'https://randomuser.me/api/portraits/women/44.jpg',
  course: 'B. Tech, CSE',
  passingYear: '2020-26',
  company: 'J P Morgan',
  designation: 'Software Developer engineer',
  about:
    'As a Software Development Engineer at JP Morgan, I use my skills from Aharada Education to develop innovative solutions that improve efficiency and user experiences. My passion for coding and problem-solving drives my contributions to exciting projects in the financial sector.',
  experiences: [
    {
      id: '1',
      role: 'Designer',
      company: 'JP Morgan',
      type: 'Internship',
      duration: '2 mos',
      period: 'Aug 2024 - Oct 2024',
      description:
        'Collaborate with teams to enhance software interfaces. Design user-friendly layouts, conduct usability tests, and tackle design challenges.',
      iconColor: '#DCC8FC',
    },
    {
      id: '2',
      role: 'Design Certification',
      company: 'DZINR',
      type: 'Course',
      duration: '2 mos',
      period: 'JUN 2024 - Aug 2024',
      description: 'Completed Design course',
      iconColor: '#C9F4DF',
    },
  ],
};

const AlumniDetailScreen: React.FC = () => {
    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  return (
    <SafeAreaView style={styles.safeArea}>
      <GradientHeader/>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
              <Icon name="arrow-back" size={22} color="#000" /> 
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Alumni</Text><Text></Text>
     {/* <Icon name="notifications-outline" size={22} color="#000" /> */}
        </View>

        {/* User Info */}
        <View style={styles.profileSection}>
          <Image source={{ uri: alumniData.profilePic }} style={styles.avatar} />
          <Text style={styles.name}>{alumniData.name}</Text>
          <Text style={styles.meta}>
            {alumniData.course} • {alumniData.passingYear}
          </Text>
          <Text style={styles.company}>{alumniData.company}</Text>
          <Text style={styles.designation}>{alumniData.designation}</Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.connectBtn}>
              <Text style={styles.connectText}>Connect</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.messageBtn}>
              <Text style={styles.messageText}>Message</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.sectionDesc}>{alumniData.about}</Text>
        </View>

        {/* Experience */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experience</Text>
          {alumniData.experiences.map((exp) => (
            <View key={exp.id} style={styles.experienceCard}>
              <View style={[styles.iconCircle, { backgroundColor: exp.iconColor }]}>
                <Icon name="arrow-back" size={20} color="#000" />
              </View>
              <View style={styles.expDetails}>
                <Text style={styles.expTitle}>
                  {exp.role}{' '}
                  <Text style={styles.expSubTitle}>
                    • {exp.company} • {exp.type} • {exp.duration}
                  </Text>
                </Text>
                <Text style={styles.expPeriod}>{exp.period}</Text>
                <Text style={styles.expDescription}>{exp.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,

  },
  container: {
    paddingBottom: height * 0.1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
    paddingVertical: height * 0.02,

  },
  headerTitle: {
    fontSize: width * 0.05,
    fontWeight: '700',
    color: '#000',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: height * 0.03,
  },
  avatar: {
    width: width * 0.26,
    height: width * 0.26,
    borderRadius: width * 0.13,
    marginBottom: height * 0.015,
  },
  name: {
    fontSize: width * 0.05,
    fontWeight: 'bold',
    color: '#002B5B',
  },
  meta: {
    fontSize: width * 0.035,
    color: '#444',
    marginTop: 2,
  },
  company: {
    fontSize: width * 0.038,
    color: '#000',
    marginTop: 8,
  },
  designation: {
    fontSize: width * 0.034,
    color: '#777',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: height * 0.02,
  },
  connectBtn: {
    backgroundColor: '#002B5B',
    paddingHorizontal: width * 0.08,
    paddingVertical: height * 0.012,
    borderRadius: 8,
    marginRight: 10,
  },
  connectText: {
    color: '#fff',
    fontWeight: '600',
  },
  messageBtn: {
    borderWidth: 1,
    borderColor: '#002B5B',
    paddingHorizontal: width * 0.08,
    paddingVertical: height * 0.012,
    borderRadius: 8,
  },
  messageText: {
    color: '#002B5B',
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: width * 0.06,
    marginTop: height * 0.03,
  },
  sectionTitle: {
    fontSize: width * 0.045,
    fontWeight: '700',
    color: '#000',
    marginBottom: 8,
  },
  sectionDesc: {
    fontSize: width * 0.038,
    color: '#444',
    lineHeight: 22,
  },
  experienceCard: {
    flexDirection: 'row',
    marginTop: height * 0.02,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  expDetails: {
    flex: 1,
  },
  expTitle: {
    fontSize: width * 0.038,
    fontWeight: '600',
    color: '#002B5B',
  },
  expSubTitle: {
    fontSize: width * 0.035,
    fontWeight: '400',
    color: '#555',
  },
  expPeriod: {
    fontSize: width * 0.034,
    color: '#999',
    marginTop: 2,
  },
  expDescription: {
    fontSize: width * 0.034,
    color: '#666',
    marginTop: 4,
  },
});

export default AlumniDetailScreen;
