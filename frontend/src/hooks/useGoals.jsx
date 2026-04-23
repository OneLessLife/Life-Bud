import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/axios'

export function useGoals() {
  return useQuery({
    queryKey: ['goals'],
    queryFn: async () => {
      const res = await api.get('/goals/')
      return res.data
    },
  })
}

export function useCreateGoal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => api.post('/goals/', data),
    onSuccess: () => qc.invalidateQueries(['goals']),
  })
}

export function useDeleteGoal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => api.delete(`/goals/${id}/`),
    onSuccess: () => qc.invalidateQueries(['goals']),
  })
}

export function useUpdateGoal() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, ...data }) => api.patch(`/goals/${id}/`, data),
    onSuccess: () => qc.invalidateQueries(['goals']),
  })
}