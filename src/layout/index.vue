<template>
  <div class="app-shell">
    <header class="app-header">
      <div class="header-title">
        <div class="brand">体重管理系统</div>
      </div>

      <div class="header-actions">
        <div class="header-tools">
          <el-button
            :icon="isDarkMode ? Moon : Sunny"
            circle
            aria-label="切换明暗主题"
            @click="toggleTheme"
          />
          <el-button :icon="Setting" circle aria-label="设置" />
        </div>
        <el-avatar :size="36">{{ avatarText }}</el-avatar>
        <span class="user-name">{{ nickname }}</span>
        <el-button
          :icon="SwitchButton"
          type="primary"
          plain
          @click="handleLogout"
        >
          退出登录
        </el-button>
      </div>
    </header>

    <main class="app-main">
      <section class="page-content">
        <RouterView />
      </section>
    </main>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { Moon, Setting, Sunny, SwitchButton } from "@element-plus/icons-vue";
import { useRouter } from "vue-router";
import { useUserStore } from "@/store/modules/user";

const router = useRouter();
const userStore = useUserStore();

const nickname = computed(() => userStore.name || "用户");
const avatarText = computed(() => nickname.value.slice(0, 1).toUpperCase());
const isDarkMode = ref(localStorage.getItem("Theme-Mode") === "dark");

applyTheme();

function applyTheme() {
  document.documentElement.classList.toggle("dark-theme", isDarkMode.value);
  localStorage.setItem("Theme-Mode", isDarkMode.value ? "dark" : "light");
}

function toggleTheme() {
  isDarkMode.value = !isDarkMode.value;
  applyTheme();
}

async function handleLogout() {
  await userStore.logout();
  router.push("/login");
}
</script>
