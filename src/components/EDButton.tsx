import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

interface EDButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
}

const EDButton: React.FC<EDButtonProps> = ({ title, onPress, disabled, style }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.button, disabled && styles.disabled, style]}
      activeOpacity={0.8}
      disabled={disabled}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
};

export default EDButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#0073A6',
    paddingVertical: hp('1.8%'),
    borderRadius: wp('4%'),
    alignItems: 'center',
  },
  disabled: {
    backgroundColor: '#D0D0D0',
  },
  buttonText: {
    color: '#fff',
    fontSize: wp('4.2%'),
    fontWeight: '600',
  },
});
