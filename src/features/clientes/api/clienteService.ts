import { apiClient } from '../../../api/client'
import { Cliente } from '../types/cliente.types'

const clienteService = {
  getById: async (id: string): Promise<Cliente> => {
    const response = await apiClient.get(`/api/Cliente/Obtener/${id}`)
    return response.data
  },

  create: async (clienteData: any): Promise<Cliente> => {
    const payload = {
      nombre: clienteData.nombre,
      apellidos: clienteData.apellidos,
      identificacion: clienteData.identificacion,
      celular: clienteData.telefonoCelular,
      otroTelefono: clienteData.otroTelefono || '',
      direccion: clienteData.direccion,
      fNacimiento: clienteData.fNacimiento,
      fAfiliacion: clienteData.fAfiliacion,
      sexo: clienteData.sexo,
      resennaPersonal: clienteData.resenaPersonal || '',
      imagen: clienteData.imagen || '',
      interesFK: clienteData.interesesId,
      usuarioId: clienteData.usuarioId
    }
    const response = await apiClient.post('/api/Cliente/Crear', payload)
    return response.data
  },

  update: async (clienteData: Cliente): Promise<Cliente> => {
    const payload = {
      id: clienteData.id,
      nombre: clienteData.nombre,
      apellidos: clienteData.apellidos,
      identificacion: clienteData.identificacion,
      celular: clienteData.telefonoCelular,
      otroTelefono: clienteData.otroTelefono || '',
      direccion: clienteData.direccion,
      fNacimiento: clienteData.fNacimiento,
      fAfiliacion: clienteData.fAfiliacion,
      sexo: clienteData.sexo,
      resennaPersonal: clienteData.resenaPersonal || '',
      imagen: clienteData.imagen || '',
      interesFK: clienteData.interesesId,
      usuarioId: clienteData.usuarioId
    }
    const response = await apiClient.post('/api/Cliente/Actualizar', payload)
    return response.data
  },

  deleteCliente: async (id: string): Promise<void> => {
    await apiClient.delete(`/api/Cliente/Eliminar/${id}`)
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/api/Cliente/Eliminar/${id}`)
  },

  list: async (
    identificacion: string = '',
    nombre: string = '',
    usuarioId: string
  ): Promise<any[]> => {
    const payload = {
      identificacion: identificacion || '',
      nombre: nombre || '',
      usuarioId: usuarioId
    }

    const response = await apiClient.post('/api/Cliente/Listado', payload)
    return Array.isArray(response.data) ? response.data : []
  }
}

export default clienteService
