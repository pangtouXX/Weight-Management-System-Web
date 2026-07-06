// src/utils/router.js

import Layout from '@/layout/index.vue'

const modules = import.meta.glob('../views/**/*.vue')

export function filterAsyncRouter(asyncRouterMap) {
  return asyncRouterMap.filter(route => {
    if (route.component) {
      if (route.component === 'Layout') {
        route.component = Layout
      } else {
        route.component = loadView(route.component)
      }
    }

    if (route.children && route.children.length) {
      route.children = filterAsyncRouter(route.children)
    }

    return true
  })
}

export function loadView(view) {
  let result

  for (const path in modules) {
    const dir = path.split('../views/')[1].split('.vue')[0]

    if (dir === view) {
      result = modules[path]
      break
    }
  }

  return result
}