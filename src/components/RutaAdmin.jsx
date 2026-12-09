import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'

function RutaAdmin({ children }) {
  const { usuario, cargando } = useAuth()

  if (cargando) {
    return <p role="status">Verificando permisos...</p>
  }

  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  if (usuario.uid !== 'rxIZxpp2XkcYEqYwmmpgjyiqriN2') {
    return <Navigate to="/" replace />
  }

  return children
}

export default RutaAdmin