import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import ErrorBoundary from './components/fx/ErrorBoundary.jsx'
import './index.css'

// Si algo rompe el render, se muestra el motivo en lugar de una pantalla negra.
const renderCrash = (error) => (
  <div style={{ minHeight: '100vh', padding: '2rem', color: '#0d0d0d', display: 'grid', placeContent: 'center', gap: '1rem', textAlign: 'center' }}>
    <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>Algo ha fallado al cargar la web.</p>
    <button type="button" onClick={() => window.location.reload()} style={{ justifySelf: 'center', padding: '0.6rem 1.4rem', borderRadius: '999px', background: '#0d0d0d', color: '#f4f2ee', border: 0 }}>
      Recargar
    </button>
    <code style={{ fontSize: '0.75rem', color: '#6e6c66', wordBreak: 'break-word' }}>{String(error?.message || error)}</code>
  </div>
)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary fallback={renderCrash}>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ErrorBoundary>
  </React.StrictMode>,
)
