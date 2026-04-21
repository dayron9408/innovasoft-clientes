import { apiClient } from '../../../api/client'
import { Interes } from '../types/intereses.types'

const interesesService = {
  getList: async (): Promise<Interes[]> => {
    const response = await apiClient.get('/api/Intereses/Listado')
    return response.data
  }
}

export default interesesService
