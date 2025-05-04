import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import GradientHeader from '../../../components/LinearGradient';
import EDInputBox from '../../../components/EDInputBox';
import {useSelector} from 'react-redux';
import axios from 'axios';
import {launchImageLibrary} from 'react-native-image-picker';

import {BASE_URL} from '../../../config/url';

const {width, height} = Dimensions.get('window');

const EditProfileScreen = () => {
  const user = useSelector(state => state.auth.user);
  const token = useSelector(state => state.auth.token);

  const [name, setName] = useState(user?.name || '');
  const [program, setProgram] = useState(user?.program || '');
  const [profileImage, setProfileImage] = useState(user?.profileImage || '');
  const [imageFile, setImageFile] = useState(null); // local image file

  const [socialLinks, setSocialLinks] = useState([user?.linkedin || '']);

  const updateLink = (index, text) => {
    const updated = [...socialLinks];
    updated[index] = text;
    setSocialLinks(updated);
  };

  const handleAddMoreLinks = () => {
    setSocialLinks([...socialLinks, '']);
  };

  const handleImagePick = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      includeBase64: false,
      selectionLimit: 1,
    });
    console.log('result', result);
    if (result.didCancel || !result.assets?.[0]) return;

    const image = result.assets[0];
    console.log('image', image);
    setProfileImage(image.uri);
    const fileName = image.fileName || `profile_${Date.now()}.jpg`;
    const mimeType = image.type || 'image/jpeg';

    setImageFile({
      uri: image.uri,
      type: mimeType,
      name: fileName,
    });
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('program', program);
      if (socialLinks[0]) {
        formData.append('linkedin', socialLinks[0]);
      }

      // if image was changed
      if (imageFile) {
        formData.append('profileImage', imageFile);
      }
      console.log('formdata', imageFile);
      const response = await axios.put(`${BASE_URL}user/update`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });
      console.log('response', response);
      if (response.data?.user) {
        Alert.alert('Success', 'Profile updated successfully');
      } else {
        Alert.alert('Failed', 'Update failed. Try again.');
      }
    } catch (error) {
      console.error('Update error:', error);
      Alert.alert('Error', 'Something went wrong while updating profile');
    }
  };

  const handleCancel = () => {
    setName(user?.name || '');
    setProgram(user?.program || '');
    setProfileImage(user?.profileImage || '');
    setSocialLinks([user?.linkedin || '']);
    setImageFile(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <GradientHeader />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.header}>Edit Profile</Text>

        {/* Profile Image */}
        <View style={styles.profileRow}>
          <Image
            source={{
              uri: imageFile ? imageFile.uri : profileImage,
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
            type="default"
            value={name}
            onChangeText={setName}
            placeholder="Your Name"
          />

          {/* Program / Course */}
          <EDInputBox
            label="Your Program"
            type="default"
            value={program}
            onChangeText={setProgram}
            placeholder="B.Tech, M.Tech etc."
          />

          {/* Social Links */}
          {socialLinks.map((link, index) => (
            <EDInputBox
              key={index}
              label={`Social Link ${index + 1}`}
              type="default"
              value={link}
              onChangeText={text => updateLink(index, text)}
              placeholder="LinkedIn or other"
            />
          ))}
        </View>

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
  container: {flex: 1},
  content: {
    padding: width * 0.05,
    paddingBottom: height * 0.05,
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
    backgroundColor: '#eee',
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
  inputContainer: {
    marginTop: height * 0.02,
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
