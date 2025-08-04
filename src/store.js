import {configureStore} from "@reduxjs/toolkit";

import accountReducer from "./features/accounts/accountSlice.js";
import customerReducer from "./features/customers/customerSlice.js";

const store = configureStore({
  reducers: {
    accounts: accountReducer,
    customers: customerReducer,
  }
})

export default store;
