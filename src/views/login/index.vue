<template>
  <main class="login-page">
    <el-form
      class="login-panel"
      :model="form"
      label-position="top"
      @submit.prevent="handleLogin"
    >
      <h1>体重管理系统</h1>
      <p>登录后进入控制台</p>

      <el-form-item class="login-field" label="用户名">
        <el-input
          v-model="form.username"
          autocomplete="username"
          placeholder="请输入用户名"
        />
      </el-form-item>

      <el-form-item class="login-field" label="密码">
        <el-input
          v-model="form.password"
          autocomplete="current-password"
          placeholder="请输入密码"
          show-password
          type="password"
        />
      </el-form-item>

      <div class="logIn-btn">
        <el-button :loading="loading" native-type="submit" type="primary">登录</el-button>
        <el-button type="primary" size="default" @click="Registrationflag = true">注册</el-button>
      </div>
    </el-form>

    <registration v-model="Registrationflag"></registration>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { reactive } from "vue";
import { useRoute, useRouter } from "vue-router";
import { ElMessage } from "element-plus";
import { useUserStore } from "@/store/modules/user";
import registration from "./dialog/registration.vue";

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();

const form = reactive({
  username: "admin",
  password: "",
});
const loading = ref(false)

async function handleLogin() {
  if (loading.value) {
    return
  }

  loading.value = true

  try {
    await userStore.login(form);
    router.push(route.query.redirect || "/");
  } catch (error) {
    ElMessage.error(error?.response?.data?.message || error?.message || "登录失败，请检查账号和密码")
  } finally {
    loading.value = false
  }
}
//====================注册===============
let Registrationflag = ref(false)

</script>
<style lang="scss" scoped>
.logIn-btn{
  margin-top: 36px;
  display: flex;
  justify-content:space-between;
  align-items: center;
  .el-button{
    width: 50%;
  }
}

.login-field {
  margin-bottom: 24px;
}
</style>
