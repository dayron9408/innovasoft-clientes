// Endpoints para gestión de clientes

import apiClient from '../client'

// Tipos
export interface Cliente {
  id: string
  nombre: string
  apellidos: string
  identificacion: string
  telefonoCelular?: string
  otroTelefono?: string
  direccion?: string
  fNacimiento?: string
  fAfiliacion?: string
  sexo?: string // 'M' o 'F'
  resenaPersonal?: string
  imagen?: string // base64
  interesesId?: string
}

export interface ClienteListFilter {
  identificacion?: string
  nombre?: string
}

export interface Interes {
  id: string
  descripcion: string
}

// Funciones para clientes
export const clientesApi = {
  // Listar clientes con filtros
  listar: async (filters?: ClienteListFilter): Promise<Cliente[]> => {
    const params = filters
      ? { identificacion: filters.identificacion, nombre: filters.nombre }
      : undefined
    const response = await apiClient.get<{ data: Cliente[] }>(
      '/Cliente/Listado',
      { params }
    )
    return response.data.data
  },

  // Obtener cliente por ID
  obtener: async (id: string): Promise<Cliente> => {
    const response = await apiClient.get<Cliente>(`/Cliente/Obtener/${id}`)
    return response.data
  },

  // Crear cliente
  crear: async (cliente: Partial<Cliente>): Promise<void> => {
    await apiClient.post('/Cliente/Crear', cliente)
  },

  // Actualizar cliente
  actualizar: async (id: string, cliente: Partial<Cliente>): Promise<void> => {
    await apiClient.post(`/Cliente/Actualizar/${id}`, cliente)
  },

  // Eliminar cliente
  eliminar: async (id: string): Promise<void> => {
    await apiClient.delete(`/Cliente/Eliminar/${id}`)
  },

  // Obtener lista de intereses
  listarIntereses: async (): Promise<Interes[]> => {
    const response = await apiClient.get<{ data: Interes[] }>(
      '/Intereses/Listado'
    )
    return response.data.data
  }
}

export default clientesApi
