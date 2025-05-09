import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch} from 'react-redux';
import {setToken, setUser} from '../redux/auth/authSlice';
import axios from 'axios';
import {BASE_URL} from '../config/url';

// Screens
import Login from '../pages/auth/screens/Login';
import SignUp from '../pages/auth/screens/SignUp';
import OTPVerification from '../pages/auth/screens/OTPVerificationScreen';
import HomeScreen from '../pages/home/screens/HomeScreen';
import CampusScreen from '../pages/campus/screens/CampusLife';
import SplashScreen from '../pages/SplashScreen/SplashScreen';
import OnboardingScreen from '../pages/OnboardingScreen/OnboardingScreen';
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
import Register from '../pages/auth/screens/register';
import AddStoryScreen from '../pages/home/screens/AddStoryScreen';
import FullStoryScreen from '../pages/home/screens/FullStoryScreen';
import PreviewStoryScreen from '../pages/home/screens/PreviewStoryScreen';
import SubmitApplicationScreen from '../pages/home/screens/SubmitApplicationScreen';
import UploadDocumentsScreen from '../pages/home/screens/UploadDocumentsScreen';
import ApplicationDetailScreen from '../pages/home/screens/ApplicationDetailScreen';
import CampusDetailScreen from '../pages/campus/screens/CampusDetailScreen';

const Stack = createNativeStackNavigator();

function RootNavigation() {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const init = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (token) {
          dispatch(setToken(token));
          setIsLoggedIn(true);
          console.log('Token:', token);
          const res = await axios.get(`${BASE_URL}user/me`, {
            headers: {Authorization: `Bearer ${token}`},
          });
          console.log('User:', res.data);
          if (res.data) dispatch(setUser(res.data));
        }
      } catch (err) {
        console.log('Startup error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    init();
  }, [dispatch]);

  if (isLoading) return <SplashScreen />;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {isLoggedIn ? (
          <Stack.Screen name="BottomTab" component={BottomTab} />
        ) : (
          <>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Register" component={Register} />
            <Stack.Screen name="SignUp" component={SignUp} />
            <Stack.Screen name="OTPVerification" component={OTPVerification} />
          </>
        )}

        {/* Common Screens */}
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
        <Stack.Screen name="CampusScreen" component={CampusScreen} />
        <Stack.Screen name="OnboardingScreen" component={OnboardingScreen} />
        <Stack.Screen
          name="NotificationScreen"
          component={NotificationScreen}
        />
        <Stack.Screen name="TravelFeedScreen" component={TravelFeedScreen} />
        <Stack.Screen
          name="ApplicationTrackerScreen"
          component={ApplicationTrackerScreen}
        />
        <Stack.Screen
          name="CommunityFeedScreen"
          component={CommunityFeedScreen}
        />
        <Stack.Screen
          name="AlumniDetailScreen"
          component={AlumniDetailScreen}
        />
        <Stack.Screen name="PlacementScreen" component={PlacementScreen} />
        <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
        <Stack.Screen name="MentorsScreen" component={MentorsScreen} />
        <Stack.Screen
          name="ScholarshipsScreen"
          component={ScholarshipsScreen}
        />
        <Stack.Screen
          name="AchievementsScreen"
          component={AchievementsScreen}
        />
        <Stack.Screen name="EditProfileScreen" component={EditProfileScreen} />
        <Stack.Screen name="FAQsContainer" component={FAQsContainer} />
        <Stack.Screen name="ComplaintsScreen" component={ComplaintsScreen} />
        <Stack.Screen name="DepartmentsScreen" component={DepartmentsScreen} />
        <Stack.Screen
          name="AddStoryScreen"
          component={AddStoryScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen name="FullStoryScreen" component={FullStoryScreen} />
        <Stack.Screen
          name="PreviewStoryScreen"
          component={PreviewStoryScreen}
        />
        <Stack.Screen
          name="SubmitApplicationScreen"
          component={SubmitApplicationScreen}
        />
        <Stack.Screen
          name="UploadDocumentsScreen"
          component={UploadDocumentsScreen}
        />
        <Stack.Screen
          name="ApplicationDetailScreen"
          component={ApplicationDetailScreen}
        />
        <Stack.Screen
          name="CampusDetailScreen"
          component={CampusDetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default RootNavigation;
