import axios from 'axios';
import {BASE_URL} from '../config/url';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const uploadUserStory = async (file, contentType, caption = '') => {
  const formData = new FormData();
  const token = await AsyncStorage.getItem('token');

  if (!token) throw new Error('Authentication token not found');

  formData.append('story_media', {
    uri: file.uri,
    name: file.fileName,
    type: file.type,
  });

  formData.append('contentType', contentType);
  formData.append('caption', caption);

  return axios.post(`${BASE_URL}story/user`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
      Authorization: `Bearer ${token}`,
    },
  });
};
