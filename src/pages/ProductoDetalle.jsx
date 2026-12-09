import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { Spinner } from 'react-bootstrap'
import { FaShoppingCart } from 'react-icons/fa'
import { db } from '../firebase/config'
import { useCart } from '../context/useCart.js'
import SEO from '../components/SEO'

function ProductoDetalle() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let activo = true

    const cargarProducto = async () => {
      setCargando(true)
      setError('')
      setProducto(null)

      try {
        const referencia = doc(db, 'productos', id)
        const resultado = await getDoc(referencia)

        if (!activo) return

        if (resultado.exists()) {
          setProducto({
            ...resultado.data(),
            id: resultado.id
          })
        } else {
          setError('El curso no fue encontrado.')
        }
      } catch (error) {
        console.error(error)

        if (activo) {
          setError('No se pudo cargar el curso.')
        }
      } finally {
        if (activo) {
          setCargando(false)
        }
      }
    }

    cargarProducto()

    return () => {
      activo = false
    }
  }, [id])

  if (cargando) {
    return (
      <section className="detalle-curso">

        <SEO titulo="Cargando curso" />

        <div className="text-center py-5" role="status">
          <Spinner
            animation="border"
            style={{ color: '#009e88' }}
            aria-hidden="true"
          />

          <p className="mt-3">Cargando curso...</p>
        </div>

      </section>
    )
  }

  if (error || !producto) {
    return (
      <section className="detalle-curso">

        <SEO
          titulo="Curso no disponible"
          descripcion="Explorá los cursos disponibles en Tecnología con Sentido."
        />

        <p role="alert">
          {error || 'Curso no encontrado.'}
        </p>

        <Link to="/productos">Volver a los cursos</Link>
      </section>
    )
  }

  return (
    <section className="detalle-curso">

      <SEO
        titulo={producto.nombre}
        descripcion={producto.descripcion}
      />

      <h2>{producto.nombre}</h2>

      <img
        src={producto.imagen}
        alt={`Portada del curso ${producto.nombre}`}
        className="detalle-imagen"
      />

      <p>{producto.descripcion}</p>

      <p>Duración: {producto.duracion}</p>

      <p>Categoría: {producto.categoria}</p>

      <p>Precio: $ {producto.precio.toLocaleString('es-AR')}</p>

      <button
        type="button"
        onClick={() => addToCart(producto)}
      >
        <FaShoppingCart aria-hidden="true" /> Agregar al carrito
      </button>

      <br />

      <Link to="/productos">← Volver a los cursos</Link>
    </section>
  )
}

export default ProductoDetalle