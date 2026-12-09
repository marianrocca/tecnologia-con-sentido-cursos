import { useEffect, useState } from 'react'
import {
  collection,
  onSnapshot,
  addDoc,
  doc,
  updateDoc,
  deleteDoc
} from 'firebase/firestore'

import { Spinner } from 'react-bootstrap'
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa'

import { db } from '../firebase/config'
import FormularioProducto from '../components/FormularioProducto'
import ModalEliminar from '../components/ModalEliminar'
import { AdminContainer } from '../components/AdminStyles'
import SEO from '../components/SEO'

function AdminProductos() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState('')

  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [productoEditar, setProductoEditar] = useState(null)
  const [guardando, setGuardando] = useState(false)

  const [productoEliminar, setProductoEliminar] = useState(null)
  const [eliminando, setEliminando] = useState(false)
  const [errorEliminar, setErrorEliminar] = useState('')

  useEffect(() => {
    const referencia = collection(db, 'productos')

    const unsubscribe = onSnapshot(
      referencia,
      (resultado) => {
        const datos = resultado.docs.map((documento) => ({
          ...documento.data(),
          id: documento.id
        }))

        setProductos(datos)
        setError('')
        setCargando(false)
      },
      (error) => {
        console.error(error)
        setError('No se pudieron cargar los cursos.')
        setCargando(false)
      }
    )

    return unsubscribe
  }, [])

  // CREAR CURSO
  const nuevoProducto = () => {
    setProductoEditar(null)
    setMensaje('')
    setMostrarFormulario(true)
  }

  // EDITAR CURSO
  const editarProducto = (producto) => {
    setProductoEditar(producto)
    setMensaje('')
    setMostrarFormulario(true)
  }

  const cancelarFormulario = () => {
    setMostrarFormulario(false)
    setProductoEditar(null)
  }

  // GUARDAR CURSO
  const guardarProducto = async (datos) => {
    setGuardando(true)
    setMensaje('')

    try {
      if (productoEditar) {
        const referencia = doc(
          db,
          'productos',
          productoEditar.id
        )

        await updateDoc(referencia, datos)

        setMensaje('Curso actualizado correctamente.')
      } else {
        await addDoc(
          collection(db, 'productos'),
          datos
        )

        setMensaje('Curso creado correctamente.')
      }

      cancelarFormulario()
    } catch (error) {
      console.error(error)
      throw error
    } finally {
      setGuardando(false)
    }
  }

  // SOLICITAR ELIMINACIÓN
  const solicitarEliminar = (producto) => {
    setProductoEliminar(producto)
    setErrorEliminar('')
    setMensaje('')
  }

  // CANCELAR ELIMINACIÓN
  const cancelarEliminar = () => {
    setProductoEliminar(null)
    setErrorEliminar('')
  }

  // CONFIRMAR ELIMINACIÓN
  const confirmarEliminar = async () => {
    if (!productoEliminar || eliminando) return

    setEliminando(true)
    setErrorEliminar('')

    try {
      const referencia = doc(
        db,
        'productos',
        productoEliminar.id
      )

      await deleteDoc(referencia)

      setProductoEliminar(null)
      setMensaje('Curso eliminado correctamente.')
    } catch (error) {
      console.error(error)
      setErrorEliminar(
        'No se pudo eliminar el curso. Intentá nuevamente.'
      )
    } finally {
      setEliminando(false)
    }
  }

  return (
    <AdminContainer>

      <SEO
        titulo="Administración"
        descripcion="Panel de gestión de cursos de Tecnología con Sentido."
      />

      <h2>Administración de cursos</h2>

      <p>Gestioná los cursos de Tecnología con Sentido.</p>

      {mensaje && (
        <p className="admin-exito" role="status">
          {mensaje}
        </p>
      )}

      <button
        type="button"
        className="auth-boton"
        onClick={nuevoProducto}
        disabled={
          mostrarFormulario ||
          cargando ||
          !!error ||
          !!productoEliminar
        }
      >
        <FaPlus aria-hidden="true" /> Nuevo curso
      </button>

      {mostrarFormulario && (
        <FormularioProducto
          key={productoEditar?.id || 'nuevo'}
          producto={productoEditar}
          onGuardar={guardarProducto}
          onCancelar={cancelarFormulario}
          guardando={guardando}
        />
      )}

      {cargando && (
        <div className="text-center py-5" role="status">
          <Spinner
            animation="border"
            style={{ color: '#009e88' }}
            aria-hidden="true"
          />

          <p className="mt-3">Cargando cursos...</p>
        </div>
      )}

      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}

      {!cargando && !error && (
        <>
          <p className="mt-4">
            Total de cursos: <strong>{productos.length}</strong>
          </p>

          <div className="admin-tabla-container">
            <table className="admin-tabla">
              <thead>
                <tr>
                  <th scope="col">Imagen</th>
                  <th scope="col">Curso</th>
                  <th scope="col">Categoría</th>
                  <th scope="col">Duración</th>
                  <th scope="col">Precio</th>
                  <th scope="col">Acciones</th>
                </tr>
              </thead>

              <tbody>
                {productos.map((producto) => (
                  <tr key={producto.id}>
                    <td>
                      <img
                        src={producto.imagen}
                        alt={producto.nombre}
                        width="100"
                      />
                    </td>

                    <td>{producto.nombre}</td>
                    <td>{producto.categoria}</td>
                    <td>{producto.duracion}</td>

                    <td>
                      $ {producto.precio.toLocaleString('es-AR')}
                    </td>

                    <td>
                      <div className="admin-acciones">

                        <button
                          type="button"
                          className="admin-editar"
                          onClick={() => editarProducto(producto)}
                          disabled={
                            mostrarFormulario || !!productoEliminar
                          }
                          aria-label={`Editar ${producto.nombre}`}
                        >
                          <FaEdit aria-hidden="true" /> Editar
                        </button>

                        <button
                          type="button"
                          className="admin-eliminar"
                          onClick={() => solicitarEliminar(producto)}
                          disabled={
                            mostrarFormulario || !!productoEliminar
                          }
                          aria-label={`Eliminar ${producto.nombre}`}
                        >
                          <FaTrash aria-hidden="true" /> Eliminar
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {productos.length === 0 && (
            <p className="mt-3">
              No hay cursos disponibles.
            </p>
          )}
        </>
      )}

      {productoEliminar && (
        <ModalEliminar
          producto={productoEliminar}
          onConfirmar={confirmarEliminar}
          onCancelar={cancelarEliminar}
          eliminando={eliminando}
          error={errorEliminar}
        />
      )}

    </AdminContainer>
  )
}

export default AdminProductos