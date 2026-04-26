import { useQuery } from '@tanstack/react-query'
import api from '../api/axios'

export const useStats = () =>
  useQuery({ queryKey: ['stats'], queryFn: () => api.get('/stats/').then(r => r.data) })