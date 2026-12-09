import { useAuth } from '../context/useAuth.js'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

function Perfil() {
  const { usuario } = useAuth()

  return (
    <section className="auth-container">

      <SEO
        titulo="Mi cuenta"
        descripcion="Gestioná tu cuenta y continuá tu formación docente en Tecnología con Sentido."
      />

      <div className="auth-card">

        <h2>Mi cuenta</h2>

        <p>¡Bienvenido a Tecnología con Sentido!</p>

        <p>
          <strong>Correo electrónico:</strong>
        </p>

        <p>{usuario?.email}</p>

        <p>Tu sesión está activa.</p>

        <Link to="/productos" className="boton-carrito">
          Explorar cursos
        </Link>

      </div>
    </section>
  )
}

export default Perfil