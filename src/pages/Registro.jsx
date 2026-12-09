import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth.js'
import { Spinner } from 'react-bootstrap'
import SEO from '../components/SEO'

function Registro() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmarPassword, setConfirmarPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const { registro } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.')
      return
    }

    if (password !== confirmarPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setCargando(true)

    try {
      await registro(email.trim(), password)
      navigate('/')
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') {
        setError('Ya existe una cuenta con ese correo electrónico.')
      } else {
        setError('No se pudo crear la cuenta. Intentá nuevamente.')
      }
    } finally {
      setCargando(false)
    }
  }

  return (
    <section className="auth-container">

      <SEO
        titulo="Crear cuenta"
        descripcion="Creá tu cuenta en Tecnología con Sentido y comenzá tu recorrido de formación docente."
      />

      <div className="auth-card">

        <h2>Crear cuenta</h2>
        <p>Sumate a Tecnología con Sentido</p>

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
            placeholder="Mínimo 6 caracteres"
            autoComplete="new-password"
            minLength={6}
            required
          />

          <label htmlFor="confirmarPassword">
            Confirmar contraseña
          </label>
          <input
            id="confirmarPassword"
            type="password"
            value={confirmarPassword}
            onChange={(e) => setConfirmarPassword(e.target.value)}
            placeholder="Repetí tu contraseña"
            autoComplete="new-password"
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
                Creando cuenta...
              </>
            ) : (
              'Crear cuenta'
            )}
          </button>

        </form>

        <p className="auth-enlace">
          ¿Ya tenés una cuenta?{' '}
          <Link to="/login">Iniciá sesión</Link>
        </p>

      </div>
    </section>
  )
}

export default Registro