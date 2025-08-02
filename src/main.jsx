import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {Provider} from 'react-redux'
import './index.css'
import App from './App.jsx'

import store from "./store.js"

store.dispatch({type: 'account/deposit', payload: 250})
console.log(store.getState())
// 👇 now every single component of owr application knows about the Redux store, which means that every single component in the application now can read data from store and can dispatch actions to it 📍Once again this is very similar to the behavior that we see in context API so it's basically broadcasting global state into every component that actually wants to read it
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App/>
    </Provider>
  </StrictMode>,
)
