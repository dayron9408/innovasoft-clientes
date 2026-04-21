// features/intereses/hooks/useIntereses.ts
import { useQuery } from '@tanstack/react-query'
import interesesService from '../api/interesesService'

export const interesesKeys = {
  all: ['intereses'] as const,
  lists: () => [...interesesKeys.all, 'list'] as const
}

export const useIntereses = () => {
  return useQuery({
    queryKey: interesesKeys.lists(),
    queryFn: () => interesesService.getList()
  })
}
