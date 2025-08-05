import {configureStore} from "@reduxjs/toolkit";

import accountReducer from "./features/accounts/accountSlice.js";
import { configureStore } from '@reduxjs/toolkit';
import accountReducer from './accountSlice';
import customerReducer from './customerSlice';

const store = configureStore({
  reducer: {
    accounts: accountReducer,
    customers: customerReducer,
  }
});


export default store;
