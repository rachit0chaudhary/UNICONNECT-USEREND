import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation, useRoute} from '@react-navigation/native';
import GradientHeader from '../../../components/LinearGradient';
import {submitAdmission} from '../../../services/admissionService';

const {width, height} = Dimensions.get('window');

const SubmitApplicationScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {viewOnly, data} = route.params || {};

  const [formData, setFormData] = useState({
    fatherName: '',
    motherName: '',
    state: '',
    district: '',
    university: '',
    program: '',
    branch: '',
  });

  useEffect(() => {
    if (viewOnly && data) {
      setFormData({...formData, ...data});
    }
  }, [viewOnly, data]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({...prev, [field]: value}));
  };
  const handleSubmit = async () => {
    try {
      const response = await submitAdmission(formData);
      console.log('Admission Submitted:', response);

      // Navigate to tracker or show confirmation
      navigation.goBack(); // or navigate('ApplicationTrackerScreen')
    } catch (error) {
      console.error('Error submitting application:', error);
      Alert.alert(
        'Error',
        'Something went wrong while submitting the application.',
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <GradientHeader />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#004A79" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Submit Application</Text>
        <TouchableOpacity>
          <Icon size={22} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Form */}
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Application Details</Text>
        <Text style={styles.subtitle}>
          Fill in your academic and family info
        </Text>

        {[
          {label: "Father's Name", key: 'fatherName'},
          {label: "Mother's Name", key: 'motherName'},
          {label: 'State', key: 'state'},
          {label: 'District', key: 'district'},
          {label: 'University', key: 'university'},
          {label: 'Program', key: 'program'},
          {label: 'Branch', key: 'branch'},
        ].map(field => (
          <TextInput
            key={field.key}
            style={styles.input}
            placeholder={field.label}
            placeholderTextColor="#074872"
            editable={!viewOnly}
            value={formData[field.key]}
            onChangeText={value => handleInputChange(field.key, value)}
          />
        ))}

        {!viewOnly && (
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitText}>Submit Application</Text>
          </TouchableOpacity>
        )}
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
    paddingBottom: 20,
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
  submitButton: {
    backgroundColor: '#002B5B',
    paddingVertical: height * 0.015,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: height * 0.01,
  },
  submitText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: width * 0.042,
  },
});

export default SubmitApplicationScreen;
