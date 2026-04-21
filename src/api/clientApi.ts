import { apiClient as api } from './client'

interface Cliente {
  id: number
  nombre: string
  apellido: string
  documento: string
  telefono: string
  email: string
  direccion: string
  estado: 'activo' | 'inactivo'
}

export const clientApi = {
  // Obtener todos los clientes
  listarClientes: async (): Promise<{ data: Cliente[] }> => {
    const response = await api.get('/clientes')
    return response.data
  },

  // Obtener un cliente por ID
  obtenerCliente: async (id: number): Promise<Cliente> => {
    const response = await api.get(`/clientes/${id}`)
    return response.data
  },

  // Crear nuevo cliente
  crearCliente: async (cliente: Partial<Cliente>): Promise<Cliente> => {
    const response = await api.post('/clientes', cliente)
    return response.data
  },

  // Actualizar cliente
  actualizarCliente: async (
    id: number,
    cliente: Partial<Cliente>
  ): Promise<Cliente> => {
    const response = await api.put(`/clientes/${id}`, cliente)
    return response.data
  },

  // Eliminar cliente
  eliminarCliente: async (id: number): Promise<void> => {
    await api.delete(`/clientes/${id}`)
  },

  // Login
  login: async (
    username: string,
    password: string
  ): Promise<{
    userid: string
    username: string
    token: string
    expiration: string
  }> => {
    const response = await api.post('/api/Authenticate/login', {
      username,
      password
    })
    return response.data
  },

  // Registro
  register: async (
    username: string,
    email: string,
    password: string
  ): Promise<any> => {
    const response = await api.post('/api/Authenticate/register', {
      username,
      email,
      password
    })
    return response.data
  }
}
