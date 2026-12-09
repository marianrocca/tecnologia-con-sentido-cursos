import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import { Spinner } from 'react-bootstrap'
import SEO from '../components/SEO'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setCargando(true)

    try {
      await login(email.trim(), password)
      navigate('/')
    } catch {
      setError('No se pudo iniciar sesión. Verificá tus datos e intentá nuevamente.')
    } finally {
      setCargando(false)
    }
  }

  return (
    <section className="auth-container">

      <SEO
        titulo="Iniciar sesión"
        descripcion="Ingresá a tu cuenta de Tecnología con Sentido y continuá tu recorrido de formación docente."
      />

      <div className="auth-card">

        <h2>Iniciar sesión</h2>
        <p>Bienvenido a Tecnología con Sentido</p>

        {error && (
          <div className="auth-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Tu correo electrónico"
            autoComplete="email"
            required
          />

          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Tu contraseña"
            autoComplete="current-password"
            required
          />

          <button
            type="submit"
            className="auth-boton"
            disabled={cargando}
          >
            {cargando ? (
              <>
                <Spinner
                  animation="border"
                  size="sm"
                  className="me-2"
                  aria-hidden="true"
                />
                Ingresando...
              </>
            ) : (
              'Iniciar sesión'
            )}
          </button>

        </form>

        <p className="auth-enlace">
          ¿Todavía no tenés cuenta?{' '}
          <Link to="/registro">Registrate</Link>
        </p>

      </div>
    </section>
  )
}

export default Login