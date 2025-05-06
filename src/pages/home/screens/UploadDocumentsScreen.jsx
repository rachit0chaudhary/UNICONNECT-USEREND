import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  ScrollView,
  Alert,
} from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation, useRoute} from '@react-navigation/native';
import GradientHeader from '../../../components/LinearGradient';
import {uploadAdmissionDocuments} from '../../../services/admissionService';

const {width, height} = Dimensions.get('window');

const UploadDocumentsScreen = () => {
  const navigation = useNavigation();
  const {admissionId} = useRoute().params;

  const [documents, setDocuments] = useState({
    photo: null,
    aadharFront: null,
    aadharBack: null,
    tenthCertificate: null,
    twelfthOrDiploma: null,
  });

  const pickDocument = async field => {
    try {
      const result = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.images, DocumentPicker.types.pdf],
      });

      setDocuments(prev => ({...prev, [field]: result}));
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) {
        Alert.alert('Error', 'Could not select document');
      }
    }
  };

  const handleUpload = async () => {
    const formData = new FormData();

    for (const key in documents) {
      const file = documents[key];
      if (file) {
        formData.append(key, {
          uri: file.uri,
          name: file.name,
          type: file.type,
        });
      } else {
        Alert.alert(
          'Missing Document',
          `Please select ${key} before submitting.`,
        );
        return;
      }
    }

    try {
      await uploadAdmissionDocuments(admissionId, formData);
      Alert.alert('Success', 'Documents uploaded successfully', [
        {text: 'OK', onPress: () => navigation.goBack()},
      ]);
    } catch (error) {
      console.error('Upload failed', error);
      Alert.alert('Error', 'Upload failed. Try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <GradientHeader />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#004A79" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Upload Documents</Text>
        <View style={{width: 24}} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {Object.keys(documents).map(key => (
          <TouchableOpacity
            key={key}
            style={styles.filePicker}
            onPress={() => pickDocument(key)}>
            <Text style={styles.fileLabel}>{key}</Text>
            <Text style={styles.fileName}>
              {documents[key]?.name || 'No file selected'}
            </Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.uploadButton} onPress={handleUpload}>
          <Text style={styles.uploadText}>Upload</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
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
    paddingTop: height * 0.02,
    paddingBottom: height * 0.1,
  },
  filePicker: {
    marginBottom: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#074872',
    borderRadius: 10,
  },
  fileLabel: {
    fontWeight: '600',
    fontSize: 16,
    marginBottom: 4,
    color: '#002B5B',
    textTransform: 'capitalize',
  },
  fileName: {
    color: '#666',
  },
  uploadButton: {
    backgroundColor: '#002B5B',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  uploadText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: width * 0.045,
  },
});

export default UploadDocumentsScreen;
