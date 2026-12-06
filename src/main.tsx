// Librería principal React
import React from 'react'

// Renderizado React DOM
import ReactDOM from 'react-dom/client'

// Componente principal
import App from './App'

// Estilos
import './index.css'

// Contexto global JWT
import { AuthProvider } from './context/AuthContext'

// Provider SEO
import { HelmetProvider } from 'react-helmet-async'

// Crear aplicación React
ReactDOM.createRoot(
  document.getElementById('root')!
).render(

  <React.StrictMode>

    <HelmetProvider>

      <AuthProvider>

        <App />

      </AuthProvider>

    </HelmetProvider>

  </React.StrictMode>

)