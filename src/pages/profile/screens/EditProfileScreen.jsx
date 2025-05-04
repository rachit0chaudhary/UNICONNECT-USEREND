import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import GradientHeader from '../../../components/LinearGradient';
import EDInputBox from '../../../components/EDInputBox';
const {width, height} = Dimensions.get('window');

const EditProfileScreen = () => {
  const [name, setName] = useState('Harsh Panchal');
  const [selectedCourse, setSelectedCourse] = useState('Btech');
  const [socialLinks, setSocialLinks] = useState(['link 1']);

  const handleImagePick = () => {
    // Logic for picking image
    console.log('Pick image');
  };

  const updateLink = (index, text) => {
    const updatedLinks = [...socialLinks];
    updatedLinks[index] = text;
    setSocialLinks(updatedLinks);
  };

  const handleAddMoreLinks = () => {
    setSocialLinks([...socialLinks, '']);
  };

  const handleCancel = () => {
    console.log('Cancel Pressed');
  };

  const handleSave = () => {
    console.log('Saved profile with:', {name, selectedCourse, socialLinks});
  };

  return (
    <SafeAreaView style={styles.container}>
      <GradientHeader />
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <Text style={styles.header}>Edit Profile</Text>

        {/* Profile Image + Change Picture */}
        <View style={styles.profileRow}>
          <Image
            source={{
              uri: 'https://i.pravatar.cc/150?img=12',
            }}
            style={styles.profileImage}
          />
          <TouchableOpacity
            style={styles.changePictureBtn}
            onPress={handleImagePick}>
            <Ionicons name="pencil" size={18} color="#000" />
            <Text style={styles.changePictureText}>Change Picture</Text>
          </TouchableOpacity>
        </View>

        {/* Name */}

        <View style={styles.inputContainer}>
          <EDInputBox
            label="Enter Name"
            type="numeric"
            value={name}
            onChangeText={setName}
            placeholder="9876543210"
            maxLength={10}
          />

          {/* Course */}

          <EDInputBox
            label="Your Course"
            type="numeric"
            value={selectedCourse}
            onChangeText={setName}
            placeholder="9876543210"
            maxLength={10}
          />

          {/* Social Links */}

          {socialLinks.map((link, index) => (
            // <TextInput
            //   key={index}
            //   value={link}
            //   onChangeText={(text) => updateLink(index, text)}
            //   style={styles.input}
            //   placeholder={`Link ${index + 1}`}
            // />
            <EDInputBox
              key={index}
              label="Social Links"
              type="numeric"
              value={link}
              onChangeText={text => updateLink(index, text)}
              placeholder="9876543210"
              maxLength={10}
            />
          ))}
        </View>
        {/* Add More */}
        <TouchableOpacity style={styles.addMore} onPress={handleAddMoreLinks}>
          <Ionicons name="add-circle-outline" size={20} color="#999" />
          <Text style={styles.addMoreText}>Add more</Text>
        </TouchableOpacity>

        {/* Buttons */}
        <View style={styles.footerButtons}>
          <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: width * 0.05,
    paddingBottom: height * 0.05,
  },
  inputContainer: {
    marginTop: height * 0.05,
  },
  header: {
    fontSize: width * 0.06,
    fontWeight: 'bold',
    marginBottom: height * 0.02,
    marginTop: height * 0.015,
    color: '#074872',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: height * 0.025,
  },
  profileImage: {
    width: width * 0.22,
    height: width * 0.22,
    borderRadius: width * 0.11,
    marginRight: width * 0.04,
  },
  changePictureBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: width * 0.01,
  },
  changePictureText: {
    color: '#000',
    fontSize: width * 0.045,
    fontWeight: '600',
    marginLeft: width * 0.015,
  },
  label: {
    fontSize: width * 0.038,
    color: '#555',
    marginBottom: height * 0.01,
    marginTop: height * 0.02,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D3D3D3',
    borderRadius: width * 0.025,
    paddingVertical: height * 0.015,
    paddingHorizontal: width * 0.04,
    backgroundColor: '#fff',
    fontSize: width * 0.04,
  },
  addMore: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: height * 0.015,
    gap: width * 0.015,
  },
  addMoreText: {
    color: '#555',
    fontSize: width * 0.038,
  },
  footerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: height * 0.04,
  },
  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#074872',
    paddingVertical: height * 0.017,
    borderRadius: width * 0.05,
    alignItems: 'center',
    marginRight: width * 0.025,
  },
  cancelText: {
    color: '#004A79',
    fontWeight: '600',
    fontSize: width * 0.04,
  },
  saveBtn: {
    flex: 1,
    backgroundColor: '#074872',
    paddingVertical: height * 0.017,
    borderRadius: width * 0.05,
    alignItems: 'center',
  },
  saveText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: width * 0.04,
  },
});

export default EditProfileScreen;
