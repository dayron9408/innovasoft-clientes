import { apiClient } from '../../../api/client'
import { Interes } from '../types/intereses.types' // Import the type

const interesesService = {
  getList: async (): Promise<Interes[]> => {
    // Based on API spec: "URL Endpoint Carga Listado (Get): URL base + “api/Intereses/Listado”"
    const response = await apiClient.get('/api/Intereses/Listado')
    return response.data
  }
}

export default interesesService
