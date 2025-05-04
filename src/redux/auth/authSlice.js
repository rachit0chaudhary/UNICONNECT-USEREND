import {createSlice} from '@reduxjs/toolkit';

/**
 * @typedef {Object} User
 * @property {string} _id
 * @property {string} name
 * @property {string} phone
 * @property {string} dob
 * @property {string} gender
 * @property {string} profileImage
 * @property {string} bio
 * @property {boolean} isVerified
 * @property {string} deviceToken
 * @property {string} role
 * @property {string} university
 * @property {string} program
 * @property {string} branch
 * @property {string} state
 * @property {string} district
 * @property {string|null} passingYear
 * @property {string} currentStatus
 * @property {string} workingIn
 * @property {string} linkedin
 * @property {string} createdAt
 * @property {string} updatedAt
 * @property {number} __v
 */

/**
 * @type {{
 *   isAuthenticated: boolean;
 *   user: User|null;
 *   token: string|null;
 *   isFirstLaunch: boolean;
 * }}
 */
const initialState = {
  isAuthenticated: false,
  user: null,
  token: null,
  isFirstLaunch: true,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
      state.isAuthenticated = true;
    },
    setUser: (state, action) => {
      console.log('action.payload', action.payload);
      state.user = action.payload;
      console.log('state.user', state.user);
    },
    logout: state => {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
    },
    setFirstLaunch: (state, action) => {
      state.isFirstLaunch = action.payload;
    },
  },
});

export const {setToken, setUser, logout, setFirstLaunch} = authSlice.actions;
export default authSlice.reducer;
