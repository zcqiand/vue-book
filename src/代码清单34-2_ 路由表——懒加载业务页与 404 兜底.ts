import { createRouter, createWebHistory } from "vue-router";
import AppShell from "@/components/app/AppShell.vue";
import EmptyState from "@/components/app/EmptyState.vue";

// 路由入口（Sprint 2 Batch 1 增 M04 4 码表；2026-08-18 认证收口删选租户页）。
//   /login                     公共页（SSO orchestrator，不带 AppShell）
//   /                          AppShell + 守卫业务页（含 dashboard + M04 4 码表）
//   *                          兜底 404
// 守卫：DashboardPage 内 useRequireAuth（M01.F04.I03）— idle 挂起、
// anonymous / awaiting_tenant → /login、缺权 → 拦截。

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/login", component: () => import("@/pages/LoginPage.vue") },
    {
      path: "/",
      component: AppShell,
      children: [
        { path: "", name: "dashboard", component: () => import("@/pages/DashboardPage.vue") },
        // M04 基础数据 4 码表（Sprint 2 Batch 1 落地）
        { path: "models", name: "models", component: () => import("@/pages/ModelsPage.vue") },
// ...（中间略）
        {
          path: "contracts",
          name: "contracts",
          component: () => import("@/pages/ContractsPage.vue"),
        },
// ...（中间略）
        {
          path: "receipts",
          name: "receipts",
          component: () => import("@/pages/ReceiptsPage.vue"),
        },
        {
          path: "receipts/:id",
          name: "receipt-detail",
          component: () => import("@/pages/ReceiptDetailPage.vue"),
        },
// ...（中间略）
        {
          path: "data-entry",
          name: "data-entry",
          component: () => import("@/pages/DataEntryPage.vue"),
        },
// ...（中间略）
      ],
    },
    {
      path: "/:pathMatch(.*)*",
      component: EmptyState,
      props: { title: "404", description: "页面不存在" },
    },
  ],
});