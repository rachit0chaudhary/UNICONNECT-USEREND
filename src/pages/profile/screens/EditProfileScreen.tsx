import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TextInput,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const EditProfileScreen: React.FC = () => {
  const navigation = useNavigation();

  const [profileImage, setProfileImage] = useState<string>('https://randomuser.me/api/portraits/men/65.jpg');
  const [name, setName] = useState<string>('Harsh Panchal');
  const [course, setCourse] = useState<string>('Btech');
  const [socialLinks, setSocialLinks] = useState<string[]>(['link 1']);

  const handlePickImage = () => {
    launchImageLibrary(
      { mediaType: 'photo', selectionLimit: 1 },
      (response) => {
        if (response.assets && response.assets.length > 0) {
          setProfileImage(response.assets[0].uri || profileImage);
        }
      }
    );
  };

  const handleAddLink = () => {
    setSocialLinks([...socialLinks, '']);
  };

  const handleChangeLink = (index: number, value: string) => {
    const updatedLinks = [...socialLinks];
    updatedLinks[index] = value;
    setSocialLinks(updatedLinks);
  };

  const handleSaveChanges = () => {
    Alert.alert('Profile Updated', 'Your profile has been updated successfully.');
    console.log({ name, course, socialLinks, profileImage });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 80 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.title}>Edit Profile</Text>
          <Icon name="notifications-outline" size={22} color="#000" />
        </View>

        {/* Profile Image */}
        <View style={styles.imageSection}>
          <Image source={{ uri: profileImage }} style={styles.avatar} />
          <TouchableOpacity style={styles.editIcon} onPress={handlePickImage}>
            <Icon name="create-outline" size={18} color="#000" />
          </TouchableOpacity>
          <Text style={styles.imageText}>Change Picture</Text>
        </View>

        {/* Name */}
        <Text style={styles.inputLabel}>Name</Text>
        <TextInput
          style={styles.inputBox}
          value={name}
          onChangeText={setName}
        />

        {/* Course */}
        <Text style={styles.inputLabel}>Course</Text>
        <TextInput
          style={styles.inputBox}
          value={course}
          onChangeText={setCourse}
        />

        {/* Social Links */}
        <Text style={styles.inputLabel}>Social links</Text>
        {socialLinks.map((link, index) => (
          <TextInput
            key={index}
            style={styles.inputBox}
            value={link}
            onChangeText={(value) => handleChangeLink(index, value)}
            placeholder={`Link ${index + 1}`}
          />
        ))}

        {/* Add More */}
        <TouchableOpacity style={styles.addMoreBtn} onPress={handleAddLink}>
          <Icon name="add-circle-outline" size={18} color="#000" />
          <Text style={styles.addMoreText}>Add more</Text>
        </TouchableOpacity>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveBtn} onPress={handleSaveChanges}>
            <Text style={styles.saveText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
    paddingVertical: height * 0.02,
    backgroundColor: '#E8F0FF',
  },
  title: {
    fontSize: width * 0.05,
    fontWeight: '700',
    color: '#002B5B',
  },
  imageSection: {
    alignItems: 'center',
    marginVertical: height * 0.03,
  },
  avatar: {
    width: width * 0.25,
    height: width * 0.25,
    borderRadius: width * 0.125,
  },
  editIcon: {
    position: 'absolute',
    right: width * 0.36,
    bottom: 0,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 4,
    elevation: 2,
  },
  imageText: {
    marginTop: 10,
    color: '#000',
    fontWeight: '500',
  },
  inputLabel: {
    marginLeft: width * 0.06,
    marginBottom: 4,
    fontSize: width * 0.04,
    color: '#333',
    fontWeight: '600',
  },
  inputBox: {
    marginHorizontal: width * 0.05,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    paddingVertical: height * 0.012,
    paddingHorizontal: 12,
    borderRadius: 10,
    fontSize: width * 0.038,
    marginBottom: height * 0.015,
  },
  addMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: width * 0.06,
    marginTop: 6,
  },
  addMoreText: {
    marginLeft: 6,
    fontSize: width * 0.038,
    color: '#333',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 24,
  },
  cancelBtn: {
    borderColor: '#002B5B',
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: height * 0.015,
    paddingHorizontal: width * 0.1,
  },
  cancelText: {
    color: '#002B5B',
    fontWeight: '600',
  },
  saveBtn: {
    backgroundColor: '#002B5B',
    borderRadius: 10,
    paddingVertical: height * 0.015,
    paddingHorizontal: width * 0.1,
  },
  saveText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default EditProfileScreen;
