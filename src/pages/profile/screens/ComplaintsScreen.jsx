import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  Dimensions,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import GradientHeader from '../../../components/LinearGradient';

const {width, height} = Dimensions.get('window');

const ComplaintsScreen = () => {
  const navigation = useNavigation();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const maxChars = 500;

  const handleSubmit = () => {
    Alert.alert('Complaint Submitted', 'Your grievance has been received.', [
      {text: 'OK'},
    ]);
    setTitle('');
    setDescription('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <GradientHeader />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#004A79" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Complaints</Text>
        <TouchableOpacity>
          <Icon name="notifications-outline" size={22} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Form */}
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Submit Complaints & Grienvances</Text>
        <Text style={styles.subtitle}>
          Make sure to keep them valid and respectful
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Complaint Title"
          placeholderTextColor="#074872"
          value={title}
          onChangeText={setTitle}
        />

        <View style={styles.textAreaContainer}>
          <TextInput
            style={styles.textArea}
            placeholder="Describe your issue"
            placeholderTextColor="#074872"
            value={description}
            onChangeText={setDescription}
            multiline
            maxLength={maxChars}
          />
          {/* <Text style={styles.charCount}>{description.length}/{maxChars}</Text> */}
        </View>

        <Text style={styles.submittingAs}>Submitting as Harsh Panchal</Text>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingVertical: height * 0.025,
    paddingHorizontal: width * 0.05,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: width * 0.06,
    fontWeight: '700',
    color: '#074972',
  },
  content: {
    paddingHorizontal: width * 0.05,
    marginTop: height * 0.015,
  },
  title: {
    fontSize: width * 0.045,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: width * 0.035,
    color: '#000',
    marginBottom: height * 0.025,
  },
  input: {
    borderWidth: 1,
    borderColor: '#074972',
    borderRadius: 10,
    padding: 12,
    marginBottom: height * 0.02,
  },
  textAreaContainer: {
    borderWidth: 1,
    borderColor: '#074972',
    borderRadius: 10,
    padding: 10,
    minHeight: height * 0.18,
    marginBottom: 10,
  },
  textArea: {
    fontSize: width * 0.035,
    textAlignVertical: 'top',
    height: '65%',
  },
  charCount: {
    alignSelf: 'flex-end',
    color: '#888',
    fontSize: width * 0.035,
  },
  submittingAs: {
    fontSize: width * 0.035,
    marginVertical: height * 0.02,
    color: '#333',
  },
  submitButton: {
    backgroundColor: '#002B5B',
    paddingVertical: height * 0.015,
    borderRadius: 10,
    alignItems: 'center',
  },
  submitText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: width * 0.042,
  },
});

export default ComplaintsScreen;
