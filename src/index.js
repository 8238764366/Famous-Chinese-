import React from 'react';
import ReactDOM from 'react-dom/client';

// Bootstrap CSS

import 'bootstrap/dist/css/bootstrap.min.css';

// Bootstrap JavaScript

import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Bootstrap Icons

import 'bootstrap-icons/font/bootstrap-icons.css';

// Global CSS

import './index.css';

// App Component

import App from './App';

const root = ReactDOM.createRoot(
  document.getElementById('root')
);

root.render(<App />);