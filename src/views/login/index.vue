<template>
  <main class="login-page">
    <form class="login-panel" @submit.prevent="handleLogin">
      <h1>体重管理系统</h1>
      <p>登录后进入控制台</p>

      <label>
        用户名
        <input v-model="form.username" autocomplete="username" placeholder="admin" />
      </label>

      <label>
        密码
        <input v-model="form.password" autocomplete="current-password" placeholder="任意密码" type="password" />
      </label>

      <button type="submit">登录</button>
    </form>
  </main>
</template>

<script setup>
import { reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const form = reactive({
  username: 'admin',
  password: ''
})

async function handleLogin() {
  await userStore.login(form)
  router.push(route.query.redirect || '/')
}
</script>
