import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import {Provider} from 'react-redux'
import { store } from './app/store.js'
import "./styles/variables.css";
import "./styles/global.css";
import "./App.css";
import "./styles/layout.css";

createRoot(document.getElementById('root')).render(
 <Provider store={store}>
    <App />
  </Provider>
)
