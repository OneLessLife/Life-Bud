import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/axios'

const qk = ['tasks']

export const useTasks = () =>
  useQuery({ queryKey: qk, queryFn: () => api.get('/tasks/').then(r => r.data) })

export const useCreateTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (d) => api.post('/tasks/', d).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  })
}

export const useUpdateTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...d }) => api.patch(`/tasks/${id}/`, d).then(r => r.data),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  })
}

export const useDeleteTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => api.delete(`/tasks/${id}/`),
    onSuccess: () => qc.invalidateQueries({ queryKey: qk }),
  })
}