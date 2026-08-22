import axios from 'axios'
import { getToken } from '@/utils/auth'

function getErrorMessage(error) {
  return error?.response?.data?.message ||
    error?.response?.data?.msg ||
    error?.message ||
    '请求失败'
}

const service = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 10000
})

service.interceptors.request.use((config) => {
  const token = getToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

service.interceptors.response.use(
  (response) => {
    const res = response.data

    if (res && typeof res.code !== 'undefined' && ![0, 200].includes(res.code)) {
      return Promise.reject(new Error(res.message || res.msg || '请求失败'))
    }

    return res
  },
  (error) => Promise.reject(new Error(getErrorMessage(error)))
)

export default service
