import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fonts are self-hosted (not loaded from Google's servers) so no fan IP address leaves the app. Latin subset, only the weights in use.
import '@fontsource/archivo/latin-400.css'
import '@fontsource/archivo/latin-700.css'
import '@fontsource/archivo/latin-800.css'
import '@fontsource/archivo-black/latin-400.css'
import '@fontsource/permanent-marker/latin-400.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
