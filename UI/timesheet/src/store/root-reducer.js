import { combineReducers } from 'redux';

import authSlice from './slice/auth';
import toastSlice from './slice/toast';
import timesheetSlice from './slice/tasksheet';
import masterSlice from './slice/master';

export const rootReducer = combineReducers({
  auth: authSlice.reducer,
  toast: toastSlice.reducer,
  timesheet: timesheetSlice.reducer,
  master: masterSlice.reducer
});
