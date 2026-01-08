import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/theme.css';
import './styles/fonts.css';
import './styles/index.css';

// ============================
// CHOOSE YOUR PORTFOLIO VERSION
// ============================

// Option 1: Original Static Portfolio (Current Rizve Ahmad design)
import App from './app/App';

// Option 2: 3D Scrollytelling Portfolio (Interactive Three.js experience)
// import App from './app/App3D';

// ============================
// Just uncomment the version you want above!
// ============================

const rootElement = document.getElementById('root');

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
} else {
  console.error('Root element not found');
}
