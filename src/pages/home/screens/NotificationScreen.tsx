import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

import moment from 'moment';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import GradientHeader from '../../../components/LinearGradient';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

type RootStackParamList = {
  Profile: undefined;
};

interface NotificationItem {
  id: number;
  title: string;
  description: string;
  time: moment.Moment;
  icon: any;
}

const notifications: NotificationItem[] = [
  {
    id: 1,
    title: 'Administration',
    description: 'Important Announcement: College Closure Tomorrow',
    time: moment().subtract(1, 'hours'),
    icon: require('../../../assets/images/lock.png'),
  },
  {
    id: 2,
    title: 'Your Community',
    description: 'See latest posts from your colleagues and alumni',
    time: moment().subtract(2, 'hours'),
    icon: require('../../../assets/images/community.png'),
  },
  {
    id: 3,
    title: 'Exam room',
    description: 'See you updated marks from this semester',
    time: moment().subtract(15, 'hours'),
    icon: require('../../../assets/images/exam.png'),
  },
  {
    id: 4,
    title: 'Administration',
    description: 'The college will remain closed tomorrow due to an inspection',
    time: moment().subtract(1, 'days'),
    icon: require('../../../assets/images/lock.png'),
  },
  {
    id: 5,
    title: 'Your Community',
    description: 'See latest posts from your colleagues and alumni',
    time: moment().subtract(2, 'days'),
    icon: require('../../../assets/images/community.png'),
  },
  {
    id: 6,
    title: 'Exam room',
    description: 'See you updated marks from this semester',
    time: moment().subtract(4, 'days'),
    icon: require('../../../assets/images/exam.png'),
  },
];

const NotificationScreen: React.FC = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();

  const groupByDate = () => {
    const today = moment().startOf('day');
    const yesterday = moment().subtract(1, 'days').startOf('day');

    const todayNotifs: NotificationItem[] = [];
    const yesterdayNotifs: NotificationItem[] = [];
    const olderNotifs: { [date: string]: NotificationItem[] } = {};

    notifications.forEach((notif) => {
      const notifDate = moment(notif.time);
      if (notifDate.isSame(today, 'd')) {
        todayNotifs.push(notif);
      } else if (notifDate.isSame(yesterday, 'd')) {
        yesterdayNotifs.push(notif);
      } else {
        const formatted = notifDate.format('DD MMM YYYY');
        if (!olderNotifs[formatted]) olderNotifs[formatted] = [];
        olderNotifs[formatted].push(notif);
      }
    });

    return { todayNotifs, yesterdayNotifs, olderNotifs };
  };

  const { todayNotifs, yesterdayNotifs, olderNotifs } = groupByDate();

  const renderNotifItem = (notif: NotificationItem) => (
    <View key={notif.id} style={styles.notificationItem}>
      <Image source={notif.icon} style={styles.icon} />
      <View style={styles.textContent}>
        <Text style={styles.title}>{notif.title}</Text>
        <Text style={styles.desc}>{notif.description}</Text>
        <Text style={styles.time}>{moment(notif.time).fromNow()}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
        <GradientHeader/>
      {/* Header */}
      <View style={styles.header}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Icon name="arrow-back" size={24} color="#004A79" />
      </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity>
          {/* <Icon name="bell" size={22} color="#004A79" /> */}
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {todayNotifs.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Today</Text>
            {todayNotifs.map(renderNotifItem)}
          </>
        )}

        {yesterdayNotifs.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Yesterday</Text>
            {yesterdayNotifs.map(renderNotifItem)}
          </>
        )}

        {Object.keys(olderNotifs).map((date) => (
          <View key={date}>
            <Text style={styles.sectionTitle}>{date}</Text>
            {olderNotifs[date].map(renderNotifItem)}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
    //   backgroundColor: '#F5F7FA',
    },
    header: {
      paddingVertical: hp('4%'),
      paddingHorizontal: wp('5%'),
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    //   backgroundColor: '#fff',
    //   borderBottomWidth: 1,
    //   borderColor: '#eee',
    },
    headerTitle: {
      fontSize: wp('5%'),
      fontWeight: '700',
      color: '#004A79',
    },
    scroll: {
      padding: wp('5%'),
    },
    sectionTitle: {
      fontSize: wp('4.5%'),
      fontWeight: '600',
      color: '#004A79',
      marginTop: hp('2%'),
      marginBottom: hp('1%'),
    },
    notificationItem: {
    //   backgroundColor: '#fff',
      borderRadius: wp('2.5%'),
      padding: wp('4%'),
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: hp('1.5%'),
    //   shadowColor: '#000',
    //   shadowOpacity: 0.05,
    //   shadowOffset: { width: 0, height: 1 },
    //   shadowRadius: 2,
    //   elevation: 2,
    },
    icon: {
      width: wp('10%'),
      height: wp('10%'),
      resizeMode: 'contain',
      marginRight: wp('3%'),
    },
    textContent: {
      flex: 1,
    },
    title: {
      fontSize: wp('4%'),
      fontWeight: '700',
      color: '#000',
    },
    desc: {
      fontSize: wp('3.5%'),
      color: '#444',
      marginVertical: hp('0.3%'),
    },
    time: {
      fontSize: wp('3%'),
      color: '#999',
    },
  });
  

export default NotificationScreen;
