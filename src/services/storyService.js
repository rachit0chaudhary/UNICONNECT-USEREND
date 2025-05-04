import axios from 'axios';
import {BASE_URL} from '../config/url';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const uploadUserStory = async (media, contentType, caption = '') => {
  const formData = new FormData();
  const token = await AsyncStorage.getItem('token');
  console.log(token);
  if (!token) throw new Error('Authentication token not found');

  formData.append('story_media', {
    uri: media.uri,
    name: media.fileName,
    type: media.type,
  });
  console.log(
    'Uploading story...',
    media,
    'tyes',
    contentType,
    'test',
    caption,
  );

  formData.append('contentType', contentType);
  formData.append('caption', caption);

  return axios.post(`http://192.168.113.130:8080/api/story/user`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${token}`,
    },
  });
};
