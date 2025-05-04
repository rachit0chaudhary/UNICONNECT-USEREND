import React, {useState} from 'react';
import {
  View,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import Video from 'react-native-video';
import {useNavigation, useRoute} from '@react-navigation/native';
import {uploadUserStory} from '../../../services/storyService'; // adjust path if needed
// import {showMessage} from 'react-native-flash-message';

const PreviewStoryScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {media} = route.params;
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);

  const isVideo = media.type.startsWith('video');

  const handlePost = async () => {
    setLoading(true);
    try {
      const contentType = isVideo ? 'video' : 'image';
      const response = await uploadUserStory(media, contentType, caption);

      if (response.status === 201) {
        // showMessage({message: 'Story uploaded!', type: 'success'});
        navigation.navigate('HomeScreen'); // or goBack()
      } else {
        throw new Error('Unexpected response');
      }
    } catch (error) {
      console.log('Upload error', error);
      //   showMessage({
      //     message: 'Upload failed',
      //     description: error.message,
      //     type: 'danger',
      //   });
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {isVideo ? (
        <Video
          source={{uri: media.uri}}
          style={styles.media}
          controls
          resizeMode="contain"
        />
      ) : (
        <Image
          source={{uri: media.uri}}
          style={styles.media}
          resizeMode="contain"
        />
      )}

      <TextInput
        placeholder="Add a caption..."
        value={caption}
        onChangeText={setCaption}
        style={styles.captionInput}
      />

      <TouchableOpacity
        style={styles.postButton}
        onPress={handlePost}
        disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.postText}>Post</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default PreviewStoryScreen;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#fff', padding: 16},
  media: {width: '100%', height: 400, borderRadius: 12},
  captionInput: {
    marginTop: 20,
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 12,
    borderRadius: 8,
  },
  postButton: {
    marginTop: 20,
    backgroundColor: '#004A79',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  postText: {color: '#fff', fontWeight: 'bold'},
});
