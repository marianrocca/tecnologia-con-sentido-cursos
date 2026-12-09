import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import CartWidget from './CartWidget'

function NavBar() {
  const { usuario, logout, cargando } = useAuth()
  const navigate = useNavigate()

  const esAdmin =
    usuario?.uid === 'rxIZxpp2XkcYEqYwmmpgjyiqriN2'

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/')
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
      alert('No se pudo cerrar la sesión.')
    }
  }

  return (
    <nav>
      <Link to="/">Inicio</Link>

      <Link to="/productos">Cursos</Link>

      <CartWidget />

      {!cargando && (
        usuario ? (
          <>
            <Link to="/perfil">Mi cuenta</Link>

            {esAdmin && (
              <Link to="/admin">Administración</Link>
            )}

            <button
              className="boton-logout"
              onClick={handleLogout}
              type="button"
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Iniciar sesión</Link>

            <Link
              to="/registro"
              className="nav-registro"
            >
              Registrarse
            </Link>
          </>
        )
      )}
    </nav>
  )
}

export default NavBar