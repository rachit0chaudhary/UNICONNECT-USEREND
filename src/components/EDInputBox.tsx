import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TextInputProps,
  Keyboard,
  Platform,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

interface EDInputBoxProps extends TextInputProps {
  label?: string;
  type?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
}

const EDInputBox: React.FC<EDInputBoxProps> = ({
  label,
  type = 'default',
  ...props
}) => {
  return (
    <View style={styles.wrapper}>
      {label && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>{label}</Text>
        </View>
      )}
      <TextInput
        {...props}
        keyboardType={type}
        returnKeyType="done"
        onSubmitEditing={Keyboard.dismiss}
        blurOnSubmit={true}
        style={styles.input}
        placeholderTextColor="#999"
      />
    </View>
  );
};

const styles = StyleSheet.create({
    wrapper: {
      position: 'relative',
      marginBottom: hp('3%'),
    },
    labelContainer: {
      position: 'absolute',
      top: -hp('1.5%'),
      left: wp('5%'),
      backgroundColor: '#fff',
      borderRadius: wp('1%'),
      paddingHorizontal: wp('2%'),
      zIndex: 1,
    },
    label: {
      fontSize: wp('3.8%'),
      color: '#004A79',
      fontWeight: '600',
    },
    input: {
      borderWidth: 1.5,
      
      borderColor: '#004A79',
      borderRadius: wp('5%'),
      paddingVertical: hp('1.5%'),
      paddingHorizontal: wp('5%'),
      fontSize: wp('4%'),
      color: '#000',
    },
  });
  

export default EDInputBox;
