import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios'

// URL base de la API
const API_BASE_URL = 'https://innovasoftapi-production.up.railway.app/api'

// Crear instancia de Axios
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 segundos
  headers: {
    'Content-Type': 'application/json'
  }
})

// Obtener token del localStorage
const getTokenFromStorage = (): string | null => {
  try {
    const storedToken = localStorage.getItem('token')
    return storedToken || null
  } catch (error) {
    console.error('Error obteniendo token del localStorage:', error)
    return null
  }
}

// Request interceptor - Agrega Bearer token automáticamente
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getTokenFromStorage()
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // Agregar usuarioId si está disponible en el estado
    const user = localStorage.getItem('user')
    if (user) {
      try {
        const userData = JSON.parse(user)
        if (userData.userid && config.params) {
          config.params.usuarioId = userData.userid
        }
      } catch (error) {
        console.error('Error parseando user:', error)
      }
    }

    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// Response interceptor - Maneja errores globales
apiClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      const { status, data } = error.response

      // Manejar expiración de token (401)
      if (status === 401) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        localStorage.removeItem('expiration')
        error.message = 'Sesión expirada. Por favor, inicie sesión nuevamente.'
      }

      // Manejar errores de validación (422)
      if (status === 422 && data?.detail) {
        const messages = data.detail
          .map((err: any) => err.msg.replace('Value error, ', ''))
          .join('. ')
        error.message = messages
      }

      // Manejar otros errores con mensaje del servidor
      if ((status === 400 || status === 404) && data?.detail) {
        error.message =
          typeof data.detail === 'string'
            ? data.detail
            : 'Error en la solicitud'
      }
    }

    return Promise.reject(error)
  }
)

export default apiClient
