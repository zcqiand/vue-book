<script setup lang="ts">
// ...（中间略）
const { allowed, checking } = useRequireAuth();

// 拉后端菜单（2026-09-23 重设计：menus 树直传 SidebarNav，不再平铺）。
// 注意 hook 返回的是 getter 函数不是 ref —— 模板里直接当布尔用会恒 truthy，
// 必须在 computed 里显式调用（旧平铺版在 navItems computed 里调，同款坑）。
const { data: menusData, error: menuError, loading: menusIsLoading } = useBackendMenus();
const backendMenus = computed(() => menusData());
const menusLoading = computed(() => menusIsLoading());
// ...（中间略）
</script>

<template>
  <!-- M01.F04.I03：useRequireAuth 守卫 — idle 挂起 / anonymous → /login。
       未登录访问 /receipts 等业务页时不让 AppShell 渲染半残 UI，
       直接由守卫跳 /login（带 from 回跳），与 react 仓 app-shell.tsx 同构。 -->
  <div v-if="checking" />
  <div v-else-if="!allowed" />
  <!-- ...（中间略） -->
    <SidebarNav v-else :menus="backendMenus ?? []" :app-code="APP_CODE" :app-name="APP_NAME">
      <template #footerExtras><BackendSwitcher /></template>
    </SidebarNav>
    <!-- ...（中间略） -->
      <header
        class="border-b border-slate-200 flex h-14 items-center gap-4 bg-white/80 px-6 backdrop-blur"
      >
        <h1 data-testid="appshell-app-name" class="text-base font-semibold">{{ APP_NAME }}</h1>
        <!-- ...（中间略） -->
          <span v-if="displayName" data-testid="user-display-name" class="font-mono">
            <span class="text-slate-900 font-medium">{{ displayName }}</span>
          </span>
        <!-- ...（中间略） -->
      </header>
      <section class="flex-1 overflow-auto p-6">
        <!-- 2026-09-23 内容区对齐 saas-vue：max-w-6xl 居中约束——全宽铺满是
             「白凸凸松散感」的主因，参照 saas-identity-platform-vue app-shell.vue -->
        <div class="mx-auto max-w-6xl">
          <!-- B6 加载态：懒加载路由 chunk 解析期间也显示整页加载态（页面内数据门控见各页面） -->
          <Suspense>
            <router-view />
            <template #fallback>
              <PageLoading />
            </template>
          </Suspense>
        </div>
      </section>
    <!-- ...（中间略） -->
</template>