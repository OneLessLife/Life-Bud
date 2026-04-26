import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/axios'

const qk = ['weight']
export const useWeight      = () => useQuery({ queryKey: qk, queryFn: () => api.get('/weight/').then(r => r.data) })
export const useAddWeight   = () => { const qc = useQueryClient(); return useMutation({ mutationFn: (d) => api.post('/weight/', d).then(r => r.data), onSuccess: () => qc.invalidateQueries({ queryKey: qk }) }) }