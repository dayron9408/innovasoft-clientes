// Endpoints para autenticación

import apiClient from '../client'

// Tipos
export interface LoginCredentials {
  username: string
  password: string
}

export interface LoginResponse {
  token: string
  expiration: string
  userid: string
  username: string
}

export interface RegisterData {
  username: string
  email: string
  password: string
}

export interface RegisterResponse {
  status: string
  message: string
}

// Funciones de autenticación
export const authApi = {
  // Login
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>(
      '/Authenticate/login',
      credentials
    )
    return response.data
  },

  // Registro
  register: async (data: RegisterData): Promise<RegisterResponse> => {
    const response = await apiClient.post<RegisterResponse>(
      '/Authenticate/register',
      data
    )
    return response.data
  },

  // LOGOUT
  logout: async (): Promise<void> => {
    await apiClient.post('/Authenticate/logout')
  }
}

export default authApi
