import {StyleSheet, Dimensions} from 'react-native';

// Get screen dimensions
const {width, height} = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#074872',
  },
  logo: {
    width: width * 0.8,
    height: height * 0.3,
    resizeMode: 'contain',
  },
});
