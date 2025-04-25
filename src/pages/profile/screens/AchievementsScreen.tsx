import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

type Achievement = {
  id: string;
  company: string;
  type: string;
  duration: string;
  startEnd: string;
  roles: string[];
  description: string;
  iconColor: string;
};

const achievements: Achievement[] = [
  {
    id: '1',
    company: 'JP Morgan',
    type: 'Internship',
    duration: '6 mos',
    startEnd: 'Jan 2025 - Present',
    roles: ['SDE', 'Jr. SDE'],
    description:
      'Work with teams to create and maintain software. Help with coding, testing, and debugging while learning development best practices. Join agile processes and participate in code reviews to improve skills and deliver quality products.',
    iconColor: '#DCC8FC',
  },
  {
    id: '2',
    company: 'JP Morgan',
    type: 'Internship',
    duration: '2 mos',
    startEnd: 'Aug 2024 - Oct 2024',
    roles: ['Designer'],
    description:
      'Collaborate with teams to enhance software interfaces. Design user-friendly layouts, conduct usability tests, and tackle design challenges.',
    iconColor: '#DCC8FC',
  },
  {
    id: '3',
    company: 'DZINR',
    type: 'Course',
    duration: '2 mos',
    startEnd: 'JUN 2024 - Aug 2024',
    roles: ['Design Certification'],
    description: 'Completed Design course',
    iconColor: '#C9F4DF',
  },
];

const AchievementsScreen: React.FC = () => {
  const navigation = useNavigation();

  const renderItem = ({ item }: { item: Achievement }) => (
    <View style={styles.card}>
      {/* Icon & Top Section */}
      <View style={styles.topRow}>
        <View style={[styles.iconCircle, { backgroundColor: item.iconColor }]}>
          <Icon name="briefcase-outline" size={20} color="#000" />
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.company}>{item.company}</Text>
          <Text style={styles.meta}>
            {item.type} • {item.duration}
          </Text>
          <Text style={styles.meta}>{item.startEnd}</Text>
        </View>
        <TouchableOpacity>
          <Icon name="create-outline" size={20} color="#888" />
        </TouchableOpacity>
      </View>

      {/* Roles */}
      {item.roles.map((role, idx) => (
        <Text key={idx} style={styles.role}>
          {role}
        </Text>
      ))}

      {/* Description */}
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Achievements</Text>
        <Icon name="notifications-outline" size={22} color="#000" />
      </View>

      {/* List */}
      <FlatList
        data={achievements}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      />

      {/* Add Button */}
      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>Add Achievements</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FBFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: width * 0.05,
    paddingTop: height * 0.02,
    paddingBottom: height * 0.015,
    backgroundColor: '#F0F6FF',
  },
  title: {
    fontSize: width * 0.05,
    fontWeight: '700',
    color: '#002B5B',
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: width * 0.05,
    marginVertical: height * 0.012,
    padding: width * 0.04,
    borderRadius: 12,
    elevation: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    flex: 1,
    marginHorizontal: 12,
  },
  company: {
    fontSize: width * 0.042,
    fontWeight: '700',
    color: '#002B5B',
  },
  meta: {
    fontSize: width * 0.034,
    color: '#666',
  },
  role: {
    marginTop: 6,
    fontSize: width * 0.04,
    fontWeight: '600',
    color: '#002B5B',
  },
  description: {
    marginTop: 6,
    fontSize: width * 0.035,
    color: '#444',
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    left: width * 0.05,
    right: width * 0.05,
    backgroundColor: '#002B5B',
    paddingVertical: height * 0.015,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: width * 0.04,
  },
});

export default AchievementsScreen;
