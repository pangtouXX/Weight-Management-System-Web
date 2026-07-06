// src/store/modules/user.js

import { defineStore } from 'pinia'
import { getToken, setToken, removeToken } from '@/utils/auth'
import { login, getInfo, logout } from '@/api/login'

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
      const token = res.data.token

      this.token = token
      setToken(token)

      return res
    },

    async getInfo() {
      const res = await getInfo()

      const user = res.user || {}
      const roles = res.roles || []
      const permissions = res.permissions || []

      if (!roles || roles.length <= 0) {
        throw new Error('getInfo: roles must be a non-null array')
      }

      this.name = user.userName
      this.avatar = user.avatar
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