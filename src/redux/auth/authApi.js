import {createAsyncThunk} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {setToken, setUser} from './authSlice';
import {BASE_URL} from '../../config/url';

/**
 * @typedef {Object} LoginPayload
 * @property {string} phone
 */

/**
 * @typedef {Object} LoginOtpPayload
 * @property {string} phone
 * @property {string} otp
 */

/**
 * @typedef {Object} SignUpOtpPayload
 * @property {string} phone
 * @property {string} otp
 * @property {string} name
 * @property {string} dob
 * @property {string} gender
 */

// Login - send OTP to phone
export const loginUser = createAsyncThunk(
  'auth/login',
  async (phone, {dispatch}) => {
    try {
      await axios.post(`${BASE_URL}auth/login`, phone);
    } catch (error) {
      console.error('Login error:', error?.response?.data || error.message);
      throw new Error(error?.response?.data?.message || 'Login failed');
    }
  },
);

// Login - verify OTP
export const loginOtp = createAsyncThunk(
  'auth/verify-otp/login',
  async (data, {dispatch}) => {
    try {
      const response = await axios.post(
        `${BASE_URL}auth/verify-otp/login`,
        data,
      );
      const {token, user} = response.data;

      await AsyncStorage.setItem('token', token);

      dispatch(setToken(token));
      dispatch(setUser(user));
    } catch (error) {
      console.error(
        'OTP verification error:',
        error?.response?.data || error.message,
      );
      throw new Error(error?.response?.data?.message || 'Login failed');
    }
  },
);

// Register - send OTP
export const registerUser = createAsyncThunk(
  'auth/send-otp',
  async (phone, {dispatch}) => {
    try {
      await axios.post(`${BASE_URL}auth/send-otp`, phone);
    } catch (error) {
      console.error('Register error:', error?.response?.data || error.message);
      throw new Error(error?.response?.data?.message || 'Register failed');
    }
  },
);

// Register - verify OTP
export const signupOtp = createAsyncThunk(
  'auth/verify-otp/signup',
  async (data, {dispatch}) => {
    try {
      const response = await axios.post(`${BASE_URL}auth/verify-otp`, data);
      const {token, user} = response.data;

      await AsyncStorage.setItem('token', token);

      dispatch(setToken(token));
      dispatch(setUser(user));
    } catch (error) {
      console.error(
        'Signup OTP verification error:',
        error?.response?.data || error.message,
      );
      throw new Error(error?.response?.data?.message || 'Signup failed');
    }
  },
);
