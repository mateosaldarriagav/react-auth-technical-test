import axios from 'axios'
import toast from 'react-hot-toast'

import useAuthStore from '@/store/auth.store'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

let isRedirecting = false

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      if (!isRedirecting) {
        isRedirecting = true

        useAuthStore.getState().logout()

        toast.error('Tu sesión ha expirado, inicia sesión nuevamente', {
          id: 'session-expired',
        })
        setTimeout(() => {
          isRedirecting = false
        }, 1000)
        window.location.href = '/auth'
      }
    }
    return Promise.reject(error)
  },
)

export default apiClient
