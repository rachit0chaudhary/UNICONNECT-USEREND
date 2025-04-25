import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/Ionicons'; // ✅ Icon support

type RootStackParamList = {
  AlumniDetailScreen: { alumniId: string };
};

export interface Alumni {
  id: string;
  name: string;
  profilePic: string;
  course: string;
  passingYear: string;
  designation: string;
}

interface Props {
  alumni: Alumni;
  onViewDetails: (id: string) => void;
}

const AlumniCard: React.FC<Props> = ({ alumni, onViewDetails }) => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const handleConnect = () => {
    Alert.alert('Connection Request Sent', `You sent a request to ${alumni.name}`);
  };

  const handleViewDetails = () => {
    navigation.navigate('AlumniDetailScreen', { alumniId: alumni.id });
  };

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image source={{ uri: alumni.profilePic }} style={styles.avatar} />
        <View style={styles.info}>
          <Text style={styles.name}>{alumni.name}</Text>

          <View style={styles.inlineIconRow}>
            <Icon name="book-open" size={14} color="#000" style={styles.icon} />
            <Text style={styles.course}>{alumni.course}</Text>

            <Icon name="calendar" size={14} color="#000" style={[styles.icon, { marginLeft: wp('3%') }]} />
            <Text style={styles.course}>{alumni.passingYear}</Text>
          </View>

          <View style={styles.inlineIconRow}>
            <Icon name="briefcase" size={14} color="#000" style={styles.icon} />
            <Text numberOfLines={1} style={styles.designation}>{alumni.designation}</Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.outlineBtn} onPress={handleViewDetails}>
          <Text style={styles.outlineText}>View profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filledBtn} onPress={handleConnect}>
          <Text style={styles.filledText}>Connect</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: wp('5%'),
    marginHorizontal: wp('4%'),
    marginBottom: hp('2%'),
    padding: wp('4%'),
  },
  row: {
    flexDirection: 'row',
    marginBottom: hp('1.5%'),
  },
  avatar: {
    width: wp('24%'),
    height: wp('24%'),
    borderRadius: wp('2%'),
    marginRight: wp('4%'),
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontSize: wp('5.5%'),
    fontWeight: '600',
    color: '#002B5B',
  },
  course: {
    fontSize: wp('3.5%'),
    fontWeight: '500',
    color: '#000',
  },
  designation: {
    fontSize: wp('3.3%'),
    color: '#000',
    fontWeight: '500',
    flexShrink: 1,
  },
  inlineIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp('0.5%'),
    flexWrap: 'wrap',
  },
  icon: {
    marginRight: wp('1%'),
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  outlineBtn: {
    flex: 0.48,
    borderWidth: 1,
    borderColor: '#002B5B',
    paddingVertical: hp('1.2%'),
    borderRadius: wp('4.5%'),
    alignItems: 'center',
  },
  outlineText: {
    color: '#074872',
    fontWeight: '600',
    fontSize: wp('3.5%'),
  },
  filledBtn: {
    flex: 0.48,
    backgroundColor: '#074872',
    paddingVertical: hp('1.2%'),
    borderRadius: wp('4%'),
    alignItems: 'center',
  },
  filledText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: wp('3.5%'),
  },
});

export default AlumniCard;
