import router from '@/router'
import { getToken } from '@/utils/auth'
import { useUserStore } from '@/store/modules/user'
import { usePermissionStore } from '@/store/modules/permission'

const whiteList = ['/login']

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()
  const permissionStore = usePermissionStore()

  const hasToken = getToken()

  if (hasToken) {
    if (to.path === '/login') {
      next({ path: '/' })
      return
    }

    const hasRoles = userStore.roles && userStore.roles.length > 0

    if (hasRoles) {
      next()
      return
    }

    try {
      await userStore.getInfo()

      const accessRoutes = await permissionStore.generateRoutes()

      accessRoutes.forEach(route => {
        router.addRoute(route)
      })

      next({
        ...to,
        replace: true
      })
    } catch (error) {
      console.error(error)

      await userStore.resetToken()

      next({
        path: '/login',
        query: {
          redirect: to.fullPath
        }
      })
    }
    return
  }

  if (whiteList.includes(to.path)) {
    next()
    return
  }

  next({
    path: '/login',
    query: {
      redirect: to.fullPath
    }
  })
})
