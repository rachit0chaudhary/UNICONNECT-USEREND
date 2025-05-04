import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import TravelFeedScreen from './TravelFeedScreen';
import ComingSoonScreen from './ComingSoonScreen';
import HomeScreen from './home/screens/HomeScreen';
import ApplicationTrackerScreen from './application/ApplicationTrackerScreen';
import CommunityFeedScreen from './community/screen/CommunityFeedScreen';
import PlacementScreen from './placement/PlacementScreen';
import ProfileScreen from './profile/screens/ProfileScreen';
import Register from './auth/screens/register';
import SignUp from './auth/screens/SignUp';

const Tab = createBottomTabNavigator();

const BottomTab = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarStyle: {backgroundColor: '#fff'},
        tabBarActiveTintColor: '#004A79',
        tabBarInactiveTintColor: '#666',
        tabBarIcon: ({focused, color, size}) => {
          let iconName = 'home-outline';

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Comunity':
              iconName = focused ? 'people' : 'people-outline';
              break;
            case 'Application':
              iconName = focused ? 'document-text' : 'document-text-outline';
              break;
            case 'Placement':
              iconName = focused ? 'briefcase' : 'briefcase-outline';
              break;
            case 'Profile':
              iconName = focused ? 'person' : 'person-outline';
              break;
            default:
              iconName = 'ellipse';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Comunity" component={ApplicationTrackerScreen} />
      <Tab.Screen name="Application" component={CommunityFeedScreen} />
      <Tab.Screen name="Placement" component={SignUp} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default BottomTab;
