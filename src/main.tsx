import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Developer console warning
console.log('%c⚠️ WARNING!', 'color: red; font-size: 48px; font-weight: bold; text-shadow: 2px 2px #000');
console.log('%cThis is a developer tool. Any modifications here could compromise your account security!', 
  'color: red; font-size: 24px; font-weight: bold;');
console.log('%cDo not paste or run any scripts here unless you fully understand what they do!',
  'color: yellow; font-size: 18px; font-weight: bold; background-color: black; padding: 10px;');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
