import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import './paper.css';
import './cinema.css';

const html = document.documentElement;
html.classList.add('js');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) html.classList.add('reduced');
// Never leave content hidden if animation fails to start.
setTimeout(() => { if (!html.classList.contains('ready')) html.classList.add('no-gsap'); }, 3500);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
