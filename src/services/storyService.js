import axios from 'axios';
import {BASE_URL} from '../config/url';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ImageResizer from 'react-native-image-resizer'; // Add this package

export const uploadUserStory = async (file, contentType, caption = '') => {
  const token = await AsyncStorage.getItem('token');
  if (!token) throw new Error('Authentication token not found');

  try {
    // Compress the file if it's an image
    let processedFile = file;
    if (contentType === 'image') {
      console.log('Original image URI:', file.uri);
      // Resize and compress the image
      const resizedImage = await ImageResizer.createResizedImage(
        file.uri, // uri of image
        1200, // maxWidth
        1200, // maxHeight
        'JPEG', // format
        80, // quality (0-100)
        0, // rotation
        null, // output path (null = temp file)
        false, // keep metadata
        {onlyScaleDown: true}, // only resize if image is bigger than maxWidth/maxHeight
      );

      console.log('Compressed image details:', resizedImage);
      processedFile = {
        uri: resizedImage.uri,
        name: resizedImage.name || 'compressed_image.jpg',
        type: 'image/jpeg',
        size: resizedImage.size,
      };
    }

    // For videos, you might want to add video compression here
    // You'd need a library like 'react-native-video-processing'

    const formData = new FormData();
    formData.append('story_media', {
      uri: processedFile.uri,
      name:
        processedFile.name ||
        `media.${contentType === 'video' ? 'mp4' : 'jpg'}`,
      type:
        processedFile.type ||
        `${contentType === 'video' ? 'video/mp4' : 'image/jpeg'}`,
    });

    formData.append('contentType', contentType);
    formData.append('caption', caption);
    formData.append('category', 'story_media');

    console.log('Sending file:', {
      size: processedFile.size,
      name: processedFile.name,
      type: processedFile.type,
      uri: processedFile.uri,
    });

    // Try with fetch instead of axios
    const response = await fetch(`${BASE_URL}story/user`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
        // Don't set 'Content-Type' here - fetch will set it with the correct boundary
      },
      body: formData,
    });

    // Parse the response
    const responseData = await response.json();
    console.log('Upload response:', response.status, responseData);

    return {
      data: responseData,
      status: response.status,
    };
  } catch (error) {
    console.error('Upload error:', error);
    throw error;
  }
};
