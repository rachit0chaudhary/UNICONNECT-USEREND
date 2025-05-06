import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {BASE_URL} from '../config/url';

export const getAdmissionStatus = async () => {
  const token = await AsyncStorage.getItem('token');
  console.log('token101', token);
  const response = await axios.get(`${BASE_URL}admission/admissions/reported`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  console.log('response', response);
  return response.data;
};

export const submitAdmission = async formData => {
  const token = await AsyncStorage.getItem('token');
  console.log('token', token);
  console.log('URL:', `${BASE_URL}admission/admissions`);

  const response = await axios.post(
    `${BASE_URL}admission/admissions`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    },
  );
  return response.data;
};

export const uploadAdmissionDocuments = async (admissionId, formData) => {
  const token = await AsyncStorage.getItem('token');

  const response = await axios.post(
    `${BASE_URL}admission/admissions/${admissionId}/upload`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    },
  );

  return response.data;
};
