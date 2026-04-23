import { create } from 'zustand'
import api from '../api/axios'

const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: async (username, password) => {
    const res = await api.post('/auth/login/', { username, password })
    const { access, refresh } = res.data
    window.__authToken = access
    set({ token: access, isAuthenticated: true })
    return res.data
  },

  register: async (username, email, password) => {
    await api.post('/auth/register/', { username, email, password })
  },

  logout: () => {
    window.__authToken = null
    set({ user: null, token: null, isAuthenticated: false })
  },
}))

export default useAuthStore