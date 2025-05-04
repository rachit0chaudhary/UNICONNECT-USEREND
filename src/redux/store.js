import {configureStore} from '@reduxjs/toolkit';
import rootReducer from './rootReducer';

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({serializableCheck: false}),
});

// Optional: define RootState and AppDispatch via comments if needed elsewhere
// const RootState = store.getState();
// const AppDispatch = store.dispatch;
