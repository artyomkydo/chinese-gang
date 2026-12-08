import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { registerSW } from './utils/registerSW'
import { checkNetwork, initNetworkListener } from './utils/checkNetwork'

// Check network status on startup
checkNetwork()
initNetworkListener()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

registerSW()