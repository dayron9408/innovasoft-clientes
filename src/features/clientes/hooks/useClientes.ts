// features/clientes/hooks/useClientes.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import clientService from '../api/clienteService'
import { Cliente } from '../types/cliente.types'

// Query keys
export const clientesKeys = {
  all: ['clientes'] as const,
  lists: () => [...clientesKeys.all, 'list'] as const,
  list: (usuarioId: string) => [...clientesKeys.lists(), usuarioId] as const,
  details: () => [...clientesKeys.all, 'detail'] as const,
  detail: (id: string) => [...clientesKeys.details(), id] as const
}

// Hook para listar clientes
// useClientes.ts
export const useClientes = (usuarioId: string) => {
  return useQuery<Cliente[], Error>({
    // ← Especifica Error como tipo de error
    queryKey: clientesKeys.list(usuarioId),
    queryFn: () => clientService.list('', '', usuarioId),
    enabled: !!usuarioId
  })
}

// Hook para obtener un cliente por ID
export const useCliente = (id?: string) => {
  const isValidId = !!id && id !== ''

  return useQuery({
    queryKey: clientesKeys.detail(id || 'no-id'),
    queryFn: () => clientService.getById(id!),
    enabled: isValidId // Solo se ejecuta si hay ID válido
  })
}

// Hook para crear cliente
export const useCrearCliente = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (clienteData: any) => clientService.create(clienteData),
    onSuccess: () => {
      // Invalidar y refetch la lista de clientes
      queryClient.invalidateQueries({ queryKey: clientesKeys.lists() })
    }
  })
}

// Hook para actualizar cliente
export const useActualizarCliente = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (clienteData: Cliente) => clientService.update(clienteData),
    onSuccess: (_data, variables) => {
      // Invalidar la lista y el detalle específico
      queryClient.invalidateQueries({ queryKey: clientesKeys.lists() })
      queryClient.invalidateQueries({
        queryKey: clientesKeys.detail(variables.id)
      })
    }
  })
}

// Hook para eliminar cliente
export const useEliminarCliente = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => clientService.deleteCliente(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: clientesKeys.lists() })
    }
  })
}
