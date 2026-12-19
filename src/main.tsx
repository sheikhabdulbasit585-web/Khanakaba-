import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary fallbackMessage="The application encountered an unexpected initialization state. Click Return to Home or Reload Page below.">
    <App />
  </ErrorBoundary>
);

// Register and auto-update Service Worker for PWA Offline Access
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(
      (registration) => {
        // Force check for newest service worker version
        registration.update().catch(() => {});
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                console.log('[PWA] New version available; will activate on reload.');
              }
            });
          }
        });
      },
      (err) => {
        console.warn('ServiceWorker registration note: ', err);
      }
    );
  });
}
