import React from 'react'
import ReactDOM from 'react-dom/client'

import App from './App.tsx'

import { content } from './config.ts'
import '@fontsource/poppins/300.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';

// SEO Initialization
document.title = content.seo.title;
const metaDescription = document.querySelector('meta[name="description"]');
if (metaDescription) {
  metaDescription.setAttribute('content', content.seo.description);
} else {
  const meta = document.createElement('meta');
  meta.name = "description";
  meta.content = content.seo.description;
  document.head.appendChild(meta);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
