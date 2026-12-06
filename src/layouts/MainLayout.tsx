// Renderizar rutas hijas
import { Outlet } from 'react-router-dom'

// Componentes principales
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const MainLayout = () => {

  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  )
}

export default MainLayout