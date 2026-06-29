import { configureStore, combineReducers } from '@reduxjs/toolkit';
import authReducer from './auth/authSlice';
import studentReducer from './student/studentSlice';
import hostelReducer from './hostel/hostelSlice';
import menuReducer from './menu/menuSlice';
import feedbackReducer from './feedback/feedbackSlice';
import complaintReducer from './complaint/complaintSlice';
import dashboardReducer from './dashboard/dashboardSlice';
import analyticsReducer from './analytics/analyticsSlice';
import reportReducer from './report/reportSlice';

const appReducer = combineReducers({
  auth: authReducer,
  student: studentReducer,
  hostel: hostelReducer,
  menu: menuReducer,
  feedback: feedbackReducer,
  complaint: complaintReducer,
  dashboard: dashboardReducer,
  analytics: analyticsReducer,
  report: reportReducer,
});

/**
 * Root reducer wrapper.
 * When the user logs out ('auth/logout'), every slice is reset to its
 * initialState by passing undefined as the state.  This prevents stale
 * admin data (e.g. menu list, student list) from leaking into a
 * subsequent student session — and vice-versa.
 */
const rootReducer = (state, action) => {
  if (action.type === 'auth/logout') {
    state = undefined; // each slice falls back to its own initialState
  }
  return appReducer(state, action);
};

const store = configureStore({
  reducer: rootReducer,
});

export default store;

