/**
 * CLIENT ENTRY POINT - React Application Bootstrap
 * =================================================
 * This file initializes and mounts the React application to the DOM.
 * 
 * Main Functions:
 * - Creates the root React DOM element
 * - Wraps the App component in StrictMode for development warnings
 * - Mounts the application to the #root element in index.html
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

