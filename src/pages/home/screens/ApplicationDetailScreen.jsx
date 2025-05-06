import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation, useRoute} from '@react-navigation/native';
import GradientHeader from '../../../components/LinearGradient';

const {width, height} = Dimensions.get('window');

const ApplicationDetailScreen = () => {
  const navigation = useNavigation();
  const {data} = useRoute().params;

  const {
    fatherName,
    motherName,
    state,
    district,
    university,
    program,
    branch,
    documentUpload,
  } = data;

  const fields = [
    {label: "Father's Name", value: fatherName},
    {label: "Mother's Name", value: motherName},
    {label: 'State', value: state},
    {label: 'District', value: district},
    {label: 'University', value: university},
    {label: 'Program', value: program},
    {label: 'Branch', value: branch},
  ];

  return (
    <SafeAreaView style={{flex: 1}}>
      <GradientHeader />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#004A79" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Application Details</Text>
        <View style={{width: 24}} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Your Submitted Details</Text>

        {fields.map((item, index) => (
          <View style={styles.boxedField} key={index}>
            <Text style={styles.fieldLabel}>{item.label}</Text>
            <Text style={styles.fieldValue}>{item.value}</Text>
          </View>
        ))}

        {documentUpload && (
          <>
            <Text style={styles.sectionTitle}>Uploaded Documents</Text>
            {Object.entries(documentUpload).map(([key, value]) => {
              if (key === 'uploadedAt') return null;

              return (
                <View key={key} style={styles.docContainer}>
                  <Text style={styles.docLabel}>{key}</Text>
                  <Image
                    source={{uri: value}}
                    style={styles.docImage}
                    resizeMode="cover"
                  />
                </View>
              );
            })}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    paddingVertical: height * 0.025,
    paddingHorizontal: width * 0.05,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: width * 0.055,
    fontWeight: '700',
    color: '#074972',
  },
  container: {
    paddingHorizontal: width * 0.05,
    paddingBottom: 40,
  },
  title: {
    fontSize: width * 0.05,
    fontWeight: '700',
    color: '#002B5B',
    marginVertical: height * 0.02,
  },
  boxedField: {
    borderWidth: 1,
    borderColor: '#074972',
    borderRadius: 10,
    padding: 12,
    marginBottom: height * 0.02,
  },
  fieldLabel: {
    fontSize: width * 0.035,
    color: '#074872',
    marginBottom: 4,
    fontWeight: '500',
  },
  fieldValue: {
    fontSize: width * 0.045,
    fontWeight: '600',
    color: '#000',
  },
  sectionTitle: {
    fontSize: width * 0.05,
    fontWeight: '700',
    marginVertical: height * 0.02,
    color: '#002B5B',
  },
  docContainer: {
    marginBottom: height * 0.03,
  },
  docLabel: {
    fontSize: width * 0.04,
    fontWeight: '600',
    marginBottom: 8,
    color: '#074872',
    textTransform: 'capitalize',
  },
  docImage: {
    width: '100%',
    height: height * 0.25,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ccc',
  },
});

export default ApplicationDetailScreen;
