import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import './motion/motion.css';

document.documentElement.classList.add('js-ready');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
