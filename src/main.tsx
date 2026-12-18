import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource/oranienbaum/400.css';
import '@fontsource-variable/golos-text/wght.css';
import '@fontsource/jetbrains-mono/500.css';

import './styles/tokens.css';
import './styles/base.css';
import './styles/app.css';

import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
