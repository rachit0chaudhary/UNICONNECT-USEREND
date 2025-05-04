import React, {useEffect, useState, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import {useCameraDevices, Camera} from 'react-native-vision-camera';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {launchImageLibrary} from 'react-native-image-picker';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

const AddStoryScreen = () => {
  const navigation = useNavigation();
  const [hasPermission, setHasPermission] = useState(false);
  const [isFrontCamera, setIsFrontCamera] = useState(true);
  const [flash, setFlash] = useState('off');
  const cameraRef = useRef(null);
  const devices = useCameraDevices();
  console.log('Available devices:', devices);

  // Find front and back cameras from the devices array
  const frontCamera = devices.find(device => device.position === 'front');
  const backCamera = devices.find(device => device.position === 'back');

  console.log('front', frontCamera);
  console.log('back', backCamera);

  // Select device based on camera selection
  const device = isFrontCamera ? frontCamera : backCamera;
  console.log('device', device);

  useEffect(() => {
    const requestPermissions = async () => {
      const cameraPermission = await Camera.requestCameraPermission();
      const micPermission = await Camera.requestMicrophonePermission();

      let galleryPermission = true;

      if (Platform.OS === 'android') {
        if (Platform.Version >= 33) {
          const imagePermission = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
          );
          const videoPermission = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.READ_MEDIA_VIDEO,
          );
          galleryPermission =
            imagePermission === PermissionsAndroid.RESULTS.GRANTED ||
            videoPermission === PermissionsAndroid.RESULTS.GRANTED;
        } else {
          const storagePermission = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          );
          galleryPermission =
            storagePermission === PermissionsAndroid.RESULTS.GRANTED;
        }
      }
      console.log('cameraPermission', cameraPermission);
      console.log('micPermission', micPermission);
      console.log('galleryPermission', galleryPermission);

      setHasPermission(
        cameraPermission === 'granted' &&
          micPermission === 'granted' &&
          galleryPermission,
      );
    };

    requestPermissions();
  }, []);

  const openGallery = async () => {
    const result = await launchImageLibrary({
      mediaType: 'mixed',
      selectionLimit: 1,
    });

    if (result.didCancel || !result.assets?.[0]) return;

    const selected = result.assets[0];
    navigation.navigate('PreviewStoryScreen', {
      media: {
        uri: selected.uri,
        type: selected.type?.includes('video') ? 'video' : 'image',
        isFromCamera: false,
      },
    });
  };

  if (!hasPermission) {
    return (
      <View style={styles.cameraPlaceholder}>
        <Text style={styles.placeholderText}>
          Plese allow all the permissions...
        </Text>
      </View>
    );
  }
  if (!device) {
    return (
      <View style={styles.cameraPlaceholder}>
        <Text style={styles.placeholderText}>Loading camera...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        photo={true}
        video={true}
        audio={true}
        torch={flash}
      />

      <SafeAreaView style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="close" size={28} color="#fff" />
        </TouchableOpacity>

        <View style={styles.rightControls}>
          <TouchableOpacity
            onPress={() => setFlash(flash === 'on' ? 'off' : 'on')}
            style={styles.iconSpacing}>
            <Icon
              name={flash === 'on' ? 'flash' : 'flash-off'}
              size={24}
              color="#fff"
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setIsFrontCamera(prev => !prev)}
            style={styles.iconSpacing}>
            <Icon name="camera-reverse-outline" size={24} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity onPress={openGallery} style={styles.iconSpacing}>
            <Icon name="images-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
      <View style={styles.bottomControls}>
        <TouchableOpacity
          onPress={async () => {
            if (cameraRef.current) {
              try {
                const photo = await cameraRef.current.takePhoto({});
                navigation.navigate('PreviewStoryScreen', {
                  media: {
                    uri: 'file://' + photo.path,
                    type: 'image',
                    isFromCamera: true,
                  },
                });
              } catch (err) {
                console.warn('Failed to take photo:', err);
              }
            }
          }}
          style={styles.captureButton}>
          <View style={styles.innerCaptureCircle} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AddStoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: wp('5%'),
    paddingVertical: hp('1%'),
    alignItems: 'center',
    zIndex: 10,
  },
  rightControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconSpacing: {
    marginLeft: wp('4%'),
  },
  cameraPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  placeholderText: {
    color: '#ccc',
    fontSize: wp('4%'),
  },
  bottomControls: {
    position: 'absolute',
    bottom: hp('5%'),
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  captureButton: {
    width: wp('18%'),
    height: wp('18%'),
    borderRadius: wp('9%'),
    borderWidth: 4,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },

  innerCaptureCircle: {
    width: wp('12%'),
    height: wp('12%'),
    backgroundColor: '#fff',
    borderRadius: wp('6%'),
  },
});
