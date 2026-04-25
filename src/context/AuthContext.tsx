import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode
} from 'react'
import { clientApi } from '../api/clientApi'
import authApi from '../api/endpoints/auth'

// Tipos
export interface User {
  userid: string
  username: string
}

export interface AuthState {
  user: User | null
  token: string | null
  expiration: string | null
}

export interface RegisterResponse {
  status: 'Success' | 'Error'
  message?: string
  data?: any
}

export interface AuthContextType extends AuthState {
  login: (username: string, password: string) => Promise<void>
  register: (
    username: string,
    email: string,
    password: string
  ) => Promise<RegisterResponse>
  logout: () => void
  isLoading: boolean
}

// Crear el contexto
const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Provider component
interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [auth, setAuth] = useState<AuthState>(() => {
    // Cargar auth del localStorage si existe
    try {
      const storedUser = localStorage.getItem('user')
      const storedToken = localStorage.getItem('token')
      const storedExpiration = localStorage.getItem('expiration')

      if (storedUser && storedToken && storedExpiration) {
        return {
          user: JSON.parse(storedUser),
          token: storedToken,
          expiration: storedExpiration
        }
      }
    } catch (error) {
      console.error('Error cargando auth del localStorage:', error)
    }
    return { user: null, token: null, expiration: null }
  })

  const [isLoading, setIsLoading] = useState(false)

  // Logout function
  const logout = async () => {
    try {
      // Llamar al endpoint de logout para eliminar la sesión en MongoDB
      await authApi.logout()
    } catch (error) {
      console.error('Error al cerrar sesión en el servidor:', error)
      // Continuamos con la limpieza local incluso si falla el endpoint
    } finally {
      // Limpiar estado local y localStorage
      setAuth({ user: null, token: null, expiration: null })
      localStorage.removeItem('user')
      localStorage.removeItem('token')
      localStorage.removeItem('expiration')
    }
  }

  // Verificar si el token ha expirado
  useEffect(() => {
    if (!auth.token || auth.expiration === null) return

    const checkExpiration = () => {
      const expirationDate = new Date(auth.expiration!).getTime()
      const now = Date.now()

      if (expirationDate - now < 300 * 1000) {
        console.warn('Token expirado, cerrando sesión.')
        logout()
      }
    }

    const intervalId = setInterval(checkExpiration, 60000)
    checkExpiration()
    return () => clearInterval(intervalId)
  }, [auth.token, auth.expiration])

  // Login function
  const login = async (username: string, password: string) => {
    setIsLoading(true)
    try {
      const data = await clientApi.login(username, password)

      setAuth({
        user: { userid: data.userid, username: data.username },
        token: data.token ?? null,
        expiration: data.expiration ?? null
      })

      // Guardar en localStorage
      localStorage.setItem(
        'user',
        JSON.stringify({ userid: data.userid, username: data.username })
      )
      localStorage.setItem('token', data.token)
      localStorage.setItem('expiration', data.expiration)
    } catch {
      const errorMessage = 'Credenciales inválidas'
      throw new Error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  // Register function
  const register = async (
    username: string,
    email: string,
    password: string
  ): Promise<RegisterResponse> => {
    setIsLoading(true)
    try {
      await clientApi.register(username, email, password)
      return {
        status: 'Success',
        message: 'Usuario registrado exitosamente'
      }
    } catch {
      const errorMessage = 'Error al registrar usuario'
      throw new Error(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  // Render provider
  return (
    <AuthContext.Provider
      value={{
        user: auth.user,
        token: auth.token,
        expiration: auth.expiration,
        login,
        register,
        logout,
        isLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook para usar el contexto
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider')
  }
  return context
}

export default AuthContext
