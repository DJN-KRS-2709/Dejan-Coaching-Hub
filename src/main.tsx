import { createRoot, hydrateRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import App from './App.tsx'
import '@fontsource/anton/400.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import './index.css'

// Pages are prerendered at build time (scripts/prerender.mjs), so the browser hydrates the
// existing markup. The 404 page is one file for every unknown address (English or German),
// so it is rendered fresh, like the empty root on the dev server.
const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
const isNotFound = document.querySelector('meta[name="robots"][content="noindex"]') !== null;
if (root.hasChildNodes() && !isNotFound) hydrateRoot(root, app);
else createRoot(root).render(app);
