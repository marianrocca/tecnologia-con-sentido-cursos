import { useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth'
import { auth } from '../firebase/config'
import { AuthContext } from './authContext.js'

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)

  // Registrar un nuevo usuario
  const registro = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password)
  }

  // Iniciar sesión
  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password)
  }

  // Cerrar sesión
  const logout = () => {
    return signOut(auth)
  }

  // Detectar cambios en la sesión
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (usuarioActual) => {
      setUsuario(usuarioActual)
      setCargando(false)
    })

    return unsubscribe
  }, [])

  return (
    <AuthContext.Provider
      value={{
        usuario,
        cargando,
        registro,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}