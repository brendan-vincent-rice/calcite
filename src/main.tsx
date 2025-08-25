import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@esri/calcite-components/dist/calcite/calcite.css';
import '@esri/calcite-components';
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)