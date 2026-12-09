import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { Container, Row, Col, Form, Spinner, Pagination } from 'react-bootstrap'
import { FaSearch } from 'react-icons/fa'

import { db } from '../firebase/config'
import Item from './Item'

const CURSOS_POR_PAGINA = 6

function ItemListContainer() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [paginaActual, setPaginaActual] = useState(1)

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const referencia = collection(db, 'productos')
        const resultado = await getDocs(referencia)

        const datos = resultado.docs.map((documento) => ({
          ...documento.data(),
          id: documento.id
        }))

        setProductos(datos)
      } catch (error) {
        console.error(error)
        setError('No se pudieron cargar los cursos.')
      } finally {
        setCargando(false)
      }
    }

    cargarProductos()
  }, [])

  // Normalizar texto para buscar sin distinguir tildes
  const normalizar = (texto) =>
    String(texto ?? '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')

  // BUSCADOR EN TIEMPO REAL
  const productosFiltrados = productos.filter((producto) => {
    const textoBusqueda = normalizar(busqueda.trim())

    return (
      normalizar(producto.nombre).includes(textoBusqueda) ||
      normalizar(producto.categoria).includes(textoBusqueda) ||
      normalizar(producto.descripcion).includes(textoBusqueda)
    )
  })

  // PAGINACIÓN
  const totalPaginas = Math.ceil(
    productosFiltrados.length / CURSOS_POR_PAGINA
  )

  const indiceInicial =
    (paginaActual - 1) * CURSOS_POR_PAGINA

  const productosVisibles = productosFiltrados.slice(
    indiceInicial,
    indiceInicial + CURSOS_POR_PAGINA
  )

  const cambiarBusqueda = (evento) => {
    setBusqueda(evento.target.value)
    setPaginaActual(1)
  }

  return (
    <Container as="section" className="py-5">

      <h2 className="mb-4">Nuestros cursos</h2>

      {!cargando && !error && (
        <div className="buscador-cursos">

          <FaSearch aria-hidden="true" />

          <Form.Control
            type="search"
            placeholder="Buscar por nombre, categoría o descripción..."
            aria-label="Buscar cursos"
            value={busqueda}
            onChange={cambiarBusqueda}
          />

        </div>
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
          <p className="resultados-busqueda" role="status">
            {productosFiltrados.length}{' '}
            {productosFiltrados.length === 1
              ? 'curso encontrado'
              : 'cursos encontrados'}
          </p>

          {productosFiltrados.length === 0 && (
            <p className="text-center py-4">
              {productos.length === 0
                ? 'No hay cursos disponibles por el momento.'
                : 'No encontramos cursos que coincidan con tu búsqueda.'}
            </p>
          )}

          <Row className="g-4">

            {productosVisibles.map((producto) => (
              <Col
                key={producto.id}
                xs={12}
                md={6}
                lg={4}
              >
                <Item {...producto} />
              </Col>
            ))}

          </Row>

          {totalPaginas > 1 && (
            <nav aria-label="Paginación de cursos">

              <Pagination className="justify-content-center mt-5">

                <Pagination.Prev
                  disabled={paginaActual === 1}
                  onClick={() =>
                    setPaginaActual(paginaActual - 1)
                  }
                />

                {Array.from(
                  { length: totalPaginas },
                  (_, indice) => (
                    <Pagination.Item
                      key={indice + 1}
                      active={paginaActual === indice + 1}
                      onClick={() =>
                        setPaginaActual(indice + 1)
                      }
                    >
                      {indice + 1}
                    </Pagination.Item>
                  )
                )}

                <Pagination.Next
                  disabled={paginaActual === totalPaginas}
                  onClick={() =>
                    setPaginaActual(paginaActual + 1)
                  }
                />

              </Pagination>

            </nav>
          )}
        </>
      )}

    </Container>
  )
}

export default ItemListContainer