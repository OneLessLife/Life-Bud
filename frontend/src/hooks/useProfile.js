import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/axios'

const qk = ['profile']
export const useProfile      = () => useQuery({ queryKey: qk, queryFn: () => api.get('/profile/').then(r => r.data) })
export const useUpdateProfile = () => { const qc = useQueryClient(); return useMutation({ mutationFn: (d) => api.patch('/profile/', d).then(r => r.data), onSuccess: () => qc.invalidateQueries({ queryKey: qk }) }) }