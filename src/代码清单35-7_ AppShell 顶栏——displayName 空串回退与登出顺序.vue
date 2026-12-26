<script setup lang="ts">
// @entry M01.F05.I04
// AppShell — 业务页统一骨架。2026-09-23 深色侧栏重设计，镜像 react app-shell.tsx：
// 深色分组侧栏 SidebarNav（menus 树直传，flattenToNavItems 删除）、白底 h-14
// 头部（应用名 + 登录用户 + 租户切换器 + 退出登录）、根容器 bg-slate-50。
// BackendSwitcher（2026-09-23 恢复后端切换）放侧栏 footerExtras。
//
// 菜单数据源（ADR-0009）：useBackendMenus() 拉 lab 后端 /api/auth/menus；
// miss（503 MENUS_UNAVAILABLE）上抛错误态，不静默回退静态树。
import { computed, onErrorCaptured, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { LogOut } from "lucide-vue-next";
import SidebarNav from "@/components/app/SidebarNav.vue";
import BackendSwitcher from "@/components/app/BackendSwitcher.vue";
import TenantSwitcher from "@/components/app/TenantSwitcher.vue";
import PageLoading from "@/components/app/PageLoading.vue";
import Button from "@/components/ui/Button.vue";
import { useAuthStore, logout as authLogout } from "@/state/auth";
import { useRequireAuth } from "@/state/require-auth";
import { APP_CODE, APP_NAME, useBackendMenus } from "@/composables/use-backend-menus";

const auth = useAuthStore();
const router = useRouter();
// ...（中间略）

const displayName = computed(() => {
  const s = auth.authState;
  if (s.kind === "authenticated" || s.kind === "awaiting_tenant") {
    // || 而非 ??：saas 无显示名 → aspnetcore SSO 落地 displayName=""，
    // ?? 对空串不回退 → v-if 隐藏 → header 用户名消失（2026-09-23 回归锁
    // appShellDisplayName.dom.test.ts；镜像 react 仓同修）
    return s.value.user.displayName || s.value.user.username;
  }
  return "";
});

// M01.F05.I04 登出：清 token → anonymous → replace /login
function onLogout(): void {
  void authLogout().finally(() => {
    router.replace("/login");
  });
}

// 租户切换成功后整页刷新：vue-query 缓存按旧租户 bake，跨租户不通用
//（react 版以 router.refresh 达成同样效果）。
function reloadPage(): void {
  window.location.reload();
}
</script>

<template>
  <!-- ...（中间略） -->
  <header
    class="border-b border-slate-200 flex h-14 items-center gap-4 bg-white/80 px-6 backdrop-blur"
  >
    <!-- ...（中间略） -->
    <div class="ml-auto flex items-center gap-3 text-xs text-slate-500">
      <!-- 2026-09-23 用户裁定：header 右侧 = 登录用户 + 租户切换器
           （替代旧 auth-kind 徽标） -->
      <span v-if="displayName" data-testid="user-display-name" class="font-mono">
        <span class="text-slate-900 font-medium">{{ displayName }}</span>
      </span>
      <TenantSwitcher v-if="auth.authState.kind === 'authenticated'" @switched="reloadPage" />
      <Button
        v-if="auth.authState.kind === 'authenticated'"
        variant="outline"
        size="sm"
        data-fn="M01.F05.I04"
        data-testid="logout-button"
        @click="onLogout"
      >
        <LogOut class="mr-1 size-4" />
        退出登录
      </Button>
    </div>
  </header>
  <!-- ...（中间略） -->
</template>