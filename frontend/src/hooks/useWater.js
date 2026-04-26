import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/axios'

export const useWater = () =>
  useQuery({ queryKey: ['water'], queryFn: () => api.get('/water/').then(r => r.data) })

export const useUpdateWater = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (glasses) => api.patch('/water/', { glasses }).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['water'] }),
  })
}