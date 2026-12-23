import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Prerendered head tags are re-created by React when the app starts; remove them first so nothing is duplicated.
document.head.querySelectorAll('[data-rh]').forEach((el) => el.remove());

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
