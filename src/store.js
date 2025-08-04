import {applyMiddleware, combineReducers, createStore} from 'redux';
import {thunk} from 'redux-thunk';
// import {composeWithDevTools} from "@reduxjs/toolkit/src/devtoolsExtension.js";
import accountReducer from "./features/accounts/accountSlice.js";
import customerReducer from "./features/customers/customerSlice.js";
import {configureStore} from "@reduxjs/toolkit";
import {composeWithDevTools} from "@reduxjs/toolkit/src/devtoolsExtension.js";


const rootReducer = combineReducers({
  account: accountReducer,
  customer: customerReducer,
})

const store = createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(thunk))
)

export default store;
