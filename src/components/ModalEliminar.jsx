import { useEffect, useRef } from 'react'

function ModalEliminar({
  producto,
  onConfirmar,
  onCancelar,
  eliminando,
  error
}) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialogo = dialogRef.current

    dialogo.showModal()

    return () => {
      dialogo.close()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="modal-eliminar"
      aria-labelledby="titulo-eliminar"
      onCancel={(evento) => {
        evento.preventDefault()

        if (!eliminando) {
          onCancelar()
        }
      }}
    >
      <h3 id="titulo-eliminar">
        Eliminar curso
      </h3>

      <p>
        ¿Estás segura de que querés eliminar el curso
        <strong> {producto.nombre}</strong>?
      </p>

      <p>Esta acción no se puede deshacer.</p>

      {error && (
        <p className="auth-error" role="alert">
          {error}
        </p>
      )}

      <div className="modal-botones">
        <button
          type="button"
          onClick={onCancelar}
          disabled={eliminando}
          autoFocus
        >
          Cancelar
        </button>

        <button
          type="button"
          className="admin-eliminar"
          onClick={onConfirmar}
          disabled={eliminando}
        >
          {eliminando ? 'Eliminando...' : 'Eliminar curso'}
        </button>
      </div>
    </dialog>
  )
}

export default ModalEliminar