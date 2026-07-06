// src/store/modules/permission.js

import { defineStore } from 'pinia'
import { constantRoutes } from '@/router'
import { getRouters } from '@/api/menu'
import { filterAsyncRouter } from '@/utils/router'

export const usePermissionStore = defineStore('permission', {
  state: () => ({
    routes: [],
    addRoutes: []
  }),

  actions: {
    async generateRoutes() {
      const res = await getRouters()

      const asyncRoutes = filterAsyncRouter(res.data || [])
      const accessedRoutes = asyncRoutes

      this.addRoutes = accessedRoutes
      this.routes = constantRoutes.concat(accessedRoutes)

      return accessedRoutes
    }
  }
})