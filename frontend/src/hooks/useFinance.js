import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from '../api/axios'

const qk = ['finance']
export const useFinance       = () => useQuery({ queryKey: qk, queryFn: () => api.get('/finance/').then(r => r.data) })
export const useAddTransaction = () => { const qc = useQueryClient(); return useMutation({ mutationFn: (d) => api.post('/finance/', d).then(r => r.data), onSuccess: () => qc.invalidateQueries({ queryKey: qk }) }) }
export const useDeleteTransaction = () => { const qc = useQueryClient(); return useMutation({ mutationFn: (id) => api.delete(`/finance/${id}/`), onSuccess: () => qc.invalidateQueries({ queryKey: qk }) }) }