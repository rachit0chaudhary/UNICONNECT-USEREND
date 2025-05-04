import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableWithoutFeedback,
  SafeAreaView,
} from 'react-native';
import Video from 'react-native-video';
import {useNavigation, useRoute} from '@react-navigation/native';

const {width, height} = Dimensions.get('window');

const FullStoryScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {story} = route.params;

  const [currentIndex, setCurrentIndex] = useState(0);
  const files = story.files?.length > 0 ? story.files : [story.contentUrl];
  const currentFile = files[currentIndex];
  const isVideo =
    story.contentType === 'video' || currentFile?.endsWith('.mp4');

  const handleNext = () => {
    if (currentIndex < files.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      navigation.goBack();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    } else {
      navigation.goBack();
    }
  };

  const handleTap = e => {
    const tapX = e.nativeEvent.locationX;
    if (tapX < width / 2) {
      handlePrevious();
    } else {
      handleNext();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback onPress={handleTap}>
        <View style={styles.mediaWrapper}>
          {isVideo ? (
            <Video
              source={{uri: currentFile}}
              style={styles.media}
              resizeMode="cover"
              paused={false}
              controls={false}
              onEnd={handleNext}
            />
          ) : (
            <Image
              source={{uri: currentFile}}
              style={styles.media}
              resizeMode="cover"
            />
          )}
        </View>
      </TouchableWithoutFeedback>

      <View style={styles.header}>
        <Image
          source={{uri: story.postedByUser?.profileImage}}
          style={styles.avatar}
        />
        <Text style={styles.username}>{story.postedByUser?.name}</Text>
      </View>
    </SafeAreaView>
  );
};

export default FullStoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  mediaWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  media: {
    width: width,
    height: height,
  },
  header: {
    position: 'absolute',
    top: 40,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#000',
  },
  username: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
});
