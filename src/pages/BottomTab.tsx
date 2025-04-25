import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import TravelFeedScreen from "./TravelFeedScreen"
import ComingSoonScreen from './ComingSoonScreen';
import HomeScreen from './home/screens/HomeScreen';
import ApplicationTrackerScreen from './application/ApplicationTrackerScreen';
import CommunityFeedScreen from './community/screen/CommunityFeedScreen';
import PlacementScreen from './placement/PlacementScreen';
import ProfileScreen from './profile/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const BottomTab = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: { backgroundColor: '#fff', borderTopColor: '#333' },
        tabBarActiveTintColor: '#004A79',
        tabBarInactiveTintColor: '#666',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'home';
          if (route.name === 'Explore') iconName = 'search';
          else if (route.name === 'Add') iconName = 'add-circle';
          else if (route.name === 'Notifications') iconName = 'notifications';
          else if (route.name === 'Profile') iconName = 'person';
          return <Icon name={focused ? iconName : `${iconName}-outline`} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ApplicationTrackerScreen} />
      <Tab.Screen name="Add" component={CommunityFeedScreen} />
      <Tab.Screen name="Notifications" component={PlacementScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default BottomTab;
