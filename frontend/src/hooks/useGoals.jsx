import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/axios'

const fetch  = () => api.get('/goals/').then(r => r.data)
const create = (data) => api.post('/goals/', data).then(r => r.data)
const update = ({ id, ...data }) => api.patch(`/goals/${id}/`, data).then(r => r.data)
const remove = (id) => api.delete(`/goals/${id}/`)

export const useGoals = () => useQuery({ queryKey: ['goals'], queryFn: fetch })

export const useCreateGoal = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['goals'] }),
  })
}

export const useUpdateGoal = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: update,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['goals'] }),
  })
}

export const useDeleteGoal = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: remove,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['goals'] }),
  })
}