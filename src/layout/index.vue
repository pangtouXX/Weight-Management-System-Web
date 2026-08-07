<template>
  <div class="app-shell">
    <aside class="app-sidebar">
      <div class="brand">Weight Manager</div>
      <el-menu class="menu" :default-active="route.path" router>
        <el-menu-item index="/index">首页</el-menu-item>
      </el-menu>
    </aside>

    <main class="app-main">
      <header class="app-header">
        <div>
          <p class="eyebrow">体重管理系统</p>
          <h1>{{ route.meta.title || '控制台' }}</h1>
        </div>
        <el-button type="primary" plain @click="handleLogout">退出登录</el-button>
      </header>

      <section class="page-content">
        <RouterView />
      </section>
    </main>
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

async function handleLogout() {
  await userStore.logout()
  router.push('/login')
}
</script>
