import React, {useState, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  FlatList,
  Dimensions,
  Image,
  SafeAreaView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import GradientHeader from '../../../components/LinearGradient';
import {useNavigation} from '@react-navigation/native';
import {ScrollView} from 'react-native-gesture-handler';

const {width, height} = Dimensions.get('window');

const faqData = [
  {
    id: '1',
    question: 'How do I access my semester results?',
    answer:
      "You can check your results under the 'Exam Room' section in the app.",
  },
  {
    id: '2',
    question: 'Where can I apply for scholarships?',
    answer:
      "Go to the 'Scholarships' tab in your profile and browse available options.",
  },
  {
    id: '3',
    question: 'How can I contact the administration office?',
    answer:
      "You can reach out via the 'Contact Us' section or visit the admin block directly.",
  },
  {
    id: '4',
    question: 'How do I update my profile picture?',
    answer:
      "Navigate to Edit Profile in your profile tab and tap on 'Change Picture'.",
  },
  {
    id: '5',
    question: 'What is the deadline for placement registrations?',
    answer:
      "Deadlines are announced in the 'Placements' section—please keep an eye there.",
  },
  {
    id: '6',
    question: 'How to lodge a complaint or grievance?',
    answer:
      'Go to your Profile → Complaints & Grievances → Submit your complaint.',
  },
  {
    id: '7',
    question: 'Can I connect with alumni mentors?',
    answer:
      "Yes, under your profile section tap on 'Your mentors' to browse alumni.",
  },
  {
    id: '8',
    question: 'Is there a way to download the college brochure?',
    answer:
      "Yes, tap on 'Download Brochure' on the home or application screen.",
  },
];

const FAQsContainer = () => {
  const navigation = useNavigation();
  const [expandedItem, setExpandedItem] = (useState < string) | (null > null);
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const scrollRef = useRef < ScrollView > null;

  const toggleExpand = id => {
    if (expandedItem === id) {
      Animated.timing(animatedHeight, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start(() => setExpandedItem(null));
    } else {
      setExpandedItem(id);
      Animated.timing(animatedHeight, {
        toValue: height * 0.08,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  };

  const renderItem = item => {
    const isExpanded = expandedItem === item.id;

    return (
      <View style={styles.faqItem}>
        <TouchableOpacity
          style={styles.faqHeader}
          onPress={() => toggleExpand(item.id)}>
          <Text style={styles.faqQuestion}>{item.question}</Text>
          {/* <View
  style={[
    styles.iconWrapper,
    { backgroundColor: isExpanded ? "#000000" : "#48B3F8" },
  ]}
>
  <Ionicons name={isExpanded ? "remove" : "add"} size={width * 0.045} color="#FFF" />
</View> */}
        </TouchableOpacity>

        {isExpanded && (
          <Animated.View
            style={[styles.faqAnswerContainer, {height: animatedHeight}]}>
            <Text style={styles.faqAnswer}>{item.answer}</Text>
          </Animated.View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        ref={scrollRef}
        showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.headerContainer}>
          <GradientHeader />
          <View style={styles.headerContent}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={width * 0.06} color="black" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>FAQ</Text>
          </View>
        </View>

        <Image
          source={require('../../../assets/images/FaqImage.png')}
          style={styles.faqImage}
        />

        {/* FAQ List */}
        <FlatList
          data={faqData}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.faqList}
          showsVerticalScrollIndicator={false}
        />

        {/* Contact Button */}
        <TouchableOpacity style={styles.contactButton}>
          <Text style={styles.contactButtonText}>Contact Us</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: height * 0.05,
  },
  headerContainer: {
    position: 'relative',
    height: height * 0.12,
  },
  iconWrapper: {
    width: width * 0.08, // roughly 30–35px for 400–450dp width screens
    height: width * 0.08,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    right: width * 0.03,
  },

  headerContent: {
    position: 'absolute',
    top: height * 0.05,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: width * 0.05,
  },
  backButton: {
    position: 'absolute',
    left: width * 0.05,
  },
  headerTitle: {
    fontSize: width * 0.05,
    fontWeight: 'bold',
  },
  faqImage: {
    width: '100%',
    height: height * 0.25,
    resizeMode: 'contain',
    marginVertical: height * 0.02,
  },
  faqList: {
    marginTop: height * 0.02,
    paddingHorizontal: width * 0.05,
    paddingBottom: height * 0.05,
  },
  faqItem: {
    borderRadius: width * 0.04,
    marginBottom: height * 0.015,
    padding: width * 0.04,
    paddingHorizontal: width * 0.04,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 0, // Remove unnecessary padding
    gap: 10,
  },

  faqQuestion: {
    fontSize: width * 0.045,
    fontWeight: 'bold',
  },
  faqAnswerContainer: {
    marginTop: height * 0.01,
    overflow: 'hidden',
  },
  faqAnswer: {
    fontSize: width * 0.04,
    color: '#6B6B6B',
  },
  contactButton: {
    backgroundColor: '#074872',
    paddingVertical: height * 0.017,
    alignItems: 'center',
    marginHorizontal: width * 0.05,
    borderRadius: width * 0.08,
    position: 'absolute',
    bottom: height * 0.02,
    width: width * 0.9,
    alignSelf: 'center',
  },
  contactButtonText: {
    color: '#FFF',
    fontSize: width * 0.045,
    fontWeight: 'bold',
  },
});

export default FAQsContainer;
