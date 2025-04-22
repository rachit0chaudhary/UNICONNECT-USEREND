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
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import GradientHeader from '../../../components/LinearGradient';

const { width, height } = Dimensions.get('window');

type RootStackParamList = {
  Profile: undefined;
};

type Scholarship = {
  id: string;
  title: string;
  description: string;
  awardInfo: string;
  buttonLabel: string;
  image: any;
};

const scholarships: Scholarship[] = [
  {
    id: '1',
    title: 'Smart child scholarships',
    description: 'This is a small description of the given scholarship',
    awardInfo: 'Scholarships up to 80%',
    buttonLabel: 'Apply Now',
    image: require('../../../assets/images/slogo1.png'),
  },
  {
    id: '2',
    title: 'STEM Excellence Grants',
    description: 'Grants aimed at supporting students in science, technology, engineering, and math fields',
    awardInfo: 'Funding up to $5,000',
    buttonLabel: 'Learn More',
    image: require('../../../assets/images/slogo2.png'),
  },
  {
    id: '3',
    title: 'Artistic Talent Awards',
    description: 'Awards for aspiring artists to showcase their work and receive mentorship',
    awardInfo: 'Awards up to $2,500',
    buttonLabel: 'Submit Your Work',
    image: require('../../../assets/images/slogo3.png'),
  },
  {
    id: '4',
    title: 'Sports Achievement Scholarships',
    description: 'Scholarships for student-athletes demonstrating exceptional skills and leadership',
    awardInfo: 'Scholarships up to 75%',
    buttonLabel: 'Get Started',
    image: require('../../../assets/images/slogo1.png'),
  },
  {
    id: '5',
    title: 'Community Service Grants',
    description: 'Grants for students dedicated to making a positive impact in their communities',
    awardInfo: 'Funding up to $3,000',
    buttonLabel: 'Find Out More',
    image: require('../../../assets/images/slogo2.png'),
  },
];

const ScholarshipsScreen: React.FC = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const renderScholarship = ({ item }: { item: Scholarship }) => (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <View style={styles.details}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
          <Text style={styles.award}>{item.awardInfo}</Text>
        </View>
        <Image source={item.image} style={styles.logo} />
      </View>
      <View style={styles.buttonRow}>
        {/* <TouchableOpacity style={styles.ctaBtn}>
          <Icon name="arrow-forward-outline" size={16} color="#fff" />
          <Text style={styles.ctaText}>{item.buttonLabel}</Text>
        </TouchableOpacity> */}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <GradientHeader/>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#004A79" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Scholarships</Text>
          <TouchableOpacity>
                  {/* <Icon name="bell" size={22} color="#004A79" /> */}
                </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={scholarships}
        keyExtractor={(item) => item.id}
        renderItem={renderScholarship}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: height * 0.1 }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1,  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: width * 0.05,
    paddingTop: height * 0.02,
    paddingBottom: height * 0.015,

  },
  headerTitle: {
    fontSize: width * 0.06,
    fontWeight: '700',
    color: '#002B5B',
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: width * 0.05,
    marginVertical: height * 0.012,
    padding: width * 0.04,
    borderRadius: 12,
    
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  details: {
    width: '70%',
  },
  logo: {
    width: width * 0.18,
    height: width * 0.18,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  title: {
    fontSize: width * 0.048,
    fontWeight: '500',
    color: '#002B5B',
    marginBottom: 4,
  },
  description: {
    fontSize: width * 0.035,
    color: '#555',
    marginBottom: 4,
  },
  award: {
    fontSize: width * 0.035,
    color: '#007B5E',
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#002B5B',
    paddingVertical: height * 0.012,
    paddingHorizontal: width * 0.05,
    borderRadius: 10,
  },
  ctaText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 6,
    fontSize: width * 0.036,
  },
});

export default ScholarshipsScreen;
