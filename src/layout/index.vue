<template>
  <div class="app-shell">
    <aside class="app-sidebar">
      <div class="brand">Weight Manager</div>
      <nav class="menu">
        <RouterLink to="/index">首页</RouterLink>
      </nav>
    </aside>

    <main class="app-main">
      <header class="app-header">
        <div>
          <p class="eyebrow">体重管理系统</p>
          <h1>{{ route.meta.title || '控制台' }}</h1>
        </div>
        <button type="button" @click="handleLogout">退出登录</button>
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
