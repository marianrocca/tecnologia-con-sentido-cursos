import { useState } from 'react'

const formularioInicial = {
  nombre: '',
  descripcion: '',
  precio: '',
  duracion: '',
  categoria: '',
  imagen: ''
}

function FormularioProducto({
  producto,
  onGuardar,
  onCancelar,
  guardando
}) {
  const [formulario, setFormulario] = useState(
    producto
      ? {
          nombre: producto.nombre,
          descripcion: producto.descripcion,
          precio: producto.precio,
          duracion: producto.duracion,
          categoria: producto.categoria,
          imagen: producto.imagen
        }
      : formularioInicial
  )

  const [error, setError] = useState('')

  const handleChange = (evento) => {
    const { name, value } = evento.target

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value
    }))

    setError('')
  }

  const handleSubmit = async (evento) => {
    evento.preventDefault()

    const precio = Number(formulario.precio)

    if (
      !formulario.nombre.trim() ||
      !formulario.descripcion.trim() ||
      !formulario.duracion.trim() ||
      !formulario.categoria.trim() ||
      !formulario.imagen.trim()
    ) {
      setError('Todos los campos son obligatorios.')
      return
    }

    if (!Number.isFinite(precio) || precio <= 0) {
      setError('El precio debe ser mayor que cero.')
      return
    }

    try {
      const url = new URL(formulario.imagen.trim())

      if (url.protocol !== 'https:') {
        throw new Error('URL inválida')
      }
    } catch {
      setError('Ingresá una URL de imagen HTTPS válida.')
      return
    }

    setError('')

    try {
      await onGuardar({
        nombre: formulario.nombre.trim(),
        descripcion: formulario.descripcion.trim(),
        precio,
        duracion: formulario.duracion.trim(),
        categoria: formulario.categoria.trim(),
        imagen: formulario.imagen.trim()
      })
    } catch {
      setError('No se pudo guardar el curso. Intentá nuevamente.')
    }
  }

  return (
    <form
      className="admin-formulario"
      onSubmit={handleSubmit}
    >
      <h3>
        {producto ? 'Editar curso' : 'Nuevo curso'}
      </h3>

      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}

      <label htmlFor="nombre">Nombre del curso</label>
      <input
        id="nombre"
        name="nombre"
        value={formulario.nombre}
        onChange={handleChange}
        required
      />

      <label htmlFor="descripcion">Descripción</label>
      <textarea
        id="descripcion"
        name="descripcion"
        value={formulario.descripcion}
        onChange={handleChange}
        rows="4"
        required
      />

      <label htmlFor="precio">Precio en pesos</label>
      <input
        id="precio"
        name="precio"
        type="number"
        min="0.01"
        step="0.01"
        value={formulario.precio}
        onChange={handleChange}
        required
      />

      <label htmlFor="duracion">Duración</label>
      <input
        id="duracion"
        name="duracion"
        placeholder="Ejemplo: 4 semanas"
        value={formulario.duracion}
        onChange={handleChange}
        required
      />

      <label htmlFor="categoria">Categoría</label>
      <input
        id="categoria"
        name="categoria"
        value={formulario.categoria}
        onChange={handleChange}
        required
      />

      <label htmlFor="imagen">URL de la imagen</label>
      <input
        id="imagen"
        name="imagen"
        type="url"
        placeholder="https://i.ibb.co/..."
        value={formulario.imagen}
        onChange={handleChange}
        required
      />

      <div className="admin-formulario-botones">
        <button
          type="submit"
          className="auth-boton"
          disabled={guardando}
        >
          {guardando ? 'Guardando...' : 'Guardar curso'}
        </button>

        <button
          type="button"
          onClick={onCancelar}
          disabled={guardando}
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}

export default FormularioProducto