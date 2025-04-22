import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from '../pages/auth/screens/Login';
import Signin from '../pages/auth/screens/Signin';
import  OTPVerification from "../pages/auth/screens/OTPVerificationScreen"
import HomeScreen from '../pages/home/screens/HomeScreen';
import CampusScreen from '../pages/campus/screens/CampusLife';
import SplashScreen from "../pages/SplashScreen/SplashScreen"
import OnboardingScreen from "../pages/OnboardingScreen/OnboardingScreen"
import NotificationScreen from '../pages/home/screens/NotificationScreen';
import TravelFeedScreen from '../pages/TravelFeedScreen';
import BottomTab from '../pages/BottomTab';
import ApplicationTrackerScreen from '../pages/application/ApplicationTrackerScreen';
import CommunityFeedScreen from '../pages/community/screen/CommunityFeedScreen';
import AlumniDetailScreen from '../pages/community/screen/AlumniDetailScreen';
import PlacementScreen from '../pages/placement/PlacementScreen';
import ProfileScreen from '../pages/profile/screens/ProfileScreen';
import MentorsScreen from '../pages/profile/screens/MentorsScreen';
import ScholarshipsScreen from '../pages/profile/screens/ScholarshipsScreen';
import AchievementsScreen from '../pages/profile/screens/AchievementsScreen';
import EditProfileScreen from '../pages/profile/screens/EditProfileScreen';
import FAQsContainer from '../pages/profile/screens/FAQScreen';
import ComplaintsScreen from '../pages/profile/screens/ComplaintsScreen';
import DepartmentsScreen from '../pages/campus/screens/DepartmentsScreen';
export type RootStackParamList = {
  Login: undefined;
  Signin: undefined;
  OTPVerification: { phone: string };
  HomeScreen: undefined;
  CampusScreen: undefined;
  SplashScreen:undefined;
  OnboardingScreen:undefined;
  NotificationScreen: undefined;
  TravelFeedScreen: undefined;
  BottomTab: undefined;
  ApplicationTrackerScreen: undefined;
  CommunityFeedScreen: undefined;
  AlumniDetailScreen: { id: string };
  PlacementScreen: undefined;
  ProfileScreen:undefined;
  MentorsScreen: undefined;
  ScholarshipsScreen: undefined;
  AchievementsScreen: undefined;
  EditProfileScreen: undefined;
  FAQsContainer: undefined;
  ComplaintsScreen: undefined;
  DepartmentsScreen: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="BottomTab">
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Signin"
          component={Signin}
          options={{ headerShown: false }}
        />
         <Stack.Screen
          name="OTPVerification"
          component={OTPVerification}
          options={{ headerShown: false }}
        />
          <Stack.Screen
          name="HomeScreen"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
           <Stack.Screen
          name="CampusScreen"
          component={CampusScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
    name="SplashScreen"
    component={SplashScreen}
    options={{ headerShown: false }}
  />
  <Stack.Screen
    name="OnboardingScreen"
    component={OnboardingScreen}
    options={{ headerShown: false }}
  />
<Stack.Screen
  name="NotificationScreen"
  component={NotificationScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="TravelFeedScreen"
  component={TravelFeedScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="BottomTab"
  component={BottomTab}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="ApplicationTrackerScreen"
  component={ApplicationTrackerScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="CommunityFeedScreen"
  component={CommunityFeedScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="AlumniDetailScreen"
  component={AlumniDetailScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="PlacementScreen"
  component={PlacementScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="ProfileScreen"
  component={ProfileScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="MentorsScreen"
  component={MentorsScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="ScholarshipsScreen"
  component={ScholarshipsScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="AchievementsScreen"
  component={AchievementsScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="EditProfileScreen"
  component={EditProfileScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="FAQsContainer"
  component={FAQsContainer}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="ComplaintsScreen"
  component={ComplaintsScreen}
  options={{ headerShown: false }}
/>
<Stack.Screen
  name="DepartmentsScreen"
  component={DepartmentsScreen}
  options={{ headerShown: false }}
/>

      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default RootNavigation;
