// src/store/modules/user.js

import { defineStore } from 'pinia'
import { getToken, setToken, removeToken } from '@/utils/auth'
import { login, getInfo, logout } from '@/api/login'

function pickPayload(res) {
  return res?.data || res || {}
}

function pickToken(res) {
  const payload = pickPayload(res)

  return payload.token || payload.accessToken || payload.access_token || payload.jwt
}

function normalizeArray(value, fallback = []) {
  if (Array.isArray(value)) {
    return value
  }

  if (typeof value === 'string' && value) {
    return value.split(',').map(item => item.trim()).filter(Boolean)
  }

  return fallback
}

export const useUserStore = defineStore('user', {
  state: () => ({
    token: getToken(),
    name: '',
    avatar: '',
    roles: [],
    permissions: []
  }),

  actions: {
    async login(userInfo) {
      const res = await login(userInfo)
      const token = pickToken(res)

      if (!token) {
        throw new Error('登录接口未返回 token')
      }

      this.token = token
      setToken(token)

      return res
    },

    async getInfo() {
      const res = await getInfo()
      const payload = pickPayload(res)

      const user = payload.user || payload
      const roles = normalizeArray(payload.roles || user.roles, ['admin'])
      const permissions = normalizeArray(payload.permissions || user.permissions)

      if (!roles || roles.length <= 0) {
        throw new Error('getInfo: roles must be a non-null array')
      }

      this.name = user.userName || user.username || user.nickname || user.name || ''
      this.avatar = user.avatar || ''
      this.roles = roles
      this.permissions = permissions

      return res
    },

    async logout() {
      try {
        await logout()
      } finally {
        this.resetToken()
      }
    },

    resetToken() {
      this.token = ''
      this.roles = []
      this.permissions = []
      removeToken()
    }
  }
})
