import React, {useState} from 'react';
import {
  View,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import Video from 'react-native-video';
import {useNavigation, useRoute} from '@react-navigation/native';
import {uploadUserStory} from '../../../services/storyService';
import Icon from 'react-native-vector-icons/Ionicons';
import GradientHeader from '../../../components/LinearGradient';

const {width, height} = Dimensions.get('window');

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
        navigation.navigate('HomeScreen');
      } else {
        throw new Error('Unexpected response');
      }
    } catch (error) {
      console.log('Upload error', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <GradientHeader />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#004A79" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Preview Story</Text>
        <View style={{width: 24}} />
      </View>

      <View style={styles.content}>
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
          placeholderTextColor="#666"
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
    </SafeAreaView>
  );
};

export default PreviewStoryScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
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
  content: {
    flex: 1,
    paddingHorizontal: width * 0.05,
  },
  media: {
    width: '100%',
    height: height * 0.45,
    borderRadius: 12,
    marginBottom: 20,
  },
  captionInput: {
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    color: '#000',
  },
  postButton: {
    marginTop: 20,
    backgroundColor: '#004A79',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  postText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: width * 0.045,
  },
});
