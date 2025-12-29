import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// Get the root element from the HTML
const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement)

// Render the React app
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)