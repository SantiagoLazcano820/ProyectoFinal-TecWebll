// Navegación React Router
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

// Páginas
import Home from '../pages/Home'
import LoginPage from '../pages/LoginPage'
import AdminPage from '../pages/AdminPage'
import GuestPage from '../pages/GuestPage'
import UnauthorizedPage from '../pages/UnauthorizedPage'
import NotFoundPage from '../pages/NotFoundPage'

// Layout principal
import MainLayout from '../layouts/MainLayout'

// Protección JWT
import ProtectedRoute from '../components/ProtectedRoute'

const AppRoutes = () => {

  return (
    <BrowserRouter>

      <Routes>

        <Route element={<MainLayout />}>

          {/* Página principal */}
          <Route path="/" element={<Home />} />

          {/* Página login */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protección rol administrador */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRole="Administrador">
                <AdminPage />
              </ProtectedRoute>
            }
          />

          {/* Protección rol invitado */}
          <Route
            path="/guest"
            element={
              <ProtectedRoute allowedRole="Invitado">
                <GuestPage />
              </ProtectedRoute>
            }
          />

          {/* Acceso denegado */}
          <Route
            path="/unauthorized"
            element={<UnauthorizedPage />}
          />

          {/* Página no encontrada */}
          <Route
            path="*"
            element={<NotFoundPage />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  )
}

export default AppRoutes