import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import {cleanPath, preloadPage} from './site/SiteRoutes';
import './index.css';

const container = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;

async function start() {
  // prerender.js marks each page's HTML with its address. When it matches, React takes over what is already on screen.
  const prerendered = container.dataset.page === cleanPath(window.location.pathname);
  if (prerendered) await preloadPage(window.location.pathname).catch(() => {});
  // Prerendered head tags are re-created by React when the app starts; remove them first so nothing is duplicated.
  document.head.querySelectorAll('[data-rh]').forEach((el) => el.remove());
  if (prerendered) hydrateRoot(container, app);
  else createRoot(container).render(app);
}
void start();
