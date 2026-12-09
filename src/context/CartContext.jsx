import { useState } from 'react'
import { CartContext } from './cartContext.js'

export function CartProvider({ children }) {

  const [carrito, setCarrito] = useState([])

  // AGREGAR PRODUCTOS AL CARRITO
  const addToCart = (producto) => {
    setCarrito((carritoActual) => {

      const productoExistente = carritoActual.find(
        (item) => item.id === producto.id
      )

      if (productoExistente) {
        return carritoActual.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      }

      return [...carritoActual, { ...producto, cantidad: 1 }]
    })
  }

  // ELIMINAR UN PRODUCTO COMPLETAMENTE
  const removeFromCart = (id) => {
    setCarrito((carritoActual) =>
      carritoActual.filter((producto) => producto.id !== id)
    )
  }

  // DISMINUIR LA CANTIDAD DE UN PRODUCTO
  const decreaseQuantity = (id) => {
    setCarrito((carritoActual) =>
      carritoActual
        .map((producto) =>
          producto.id === id
            ? { ...producto, cantidad: producto.cantidad - 1 }
            : producto
        )
        .filter((producto) => producto.cantidad > 0)
    )
  }

  // VACIAR EL CARRITO
  const clearCart = () => {
    setCarrito([])
  }

  // CALCULAR LA CANTIDAD TOTAL
  const cantidadTotal = carrito.reduce(
    (total, item) => total + item.cantidad,
    0
  )

  return (
    <CartContext.Provider
      value={{
        carrito,
        addToCart,
        removeFromCart,
        decreaseQuantity,
        clearCart,
        cantidadTotal
      }}
    >
      {children}
    </CartContext.Provider>
  )
}