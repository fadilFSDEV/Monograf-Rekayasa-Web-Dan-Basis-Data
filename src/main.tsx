import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './index.css';

const VITE_PRELOAD_RELOAD_KEY = 'tokokarsa_vite_preload_reloaded';

window.addEventListener('vite:preloadError', (event) => {
  try {
    if (sessionStorage.getItem(VITE_PRELOAD_RELOAD_KEY) === '1') {
      return;
    }
    event.preventDefault();
    sessionStorage.setItem(VITE_PRELOAD_RELOAD_KEY, '1');
    window.location.reload();
  } catch {
    event.preventDefault();
    window.location.reload();
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
