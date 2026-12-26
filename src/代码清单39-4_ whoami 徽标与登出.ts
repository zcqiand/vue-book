// 顶栏 whoami 徽标（M01 用户管理接线）：失败静默降级（retry:false + v-if，
// 不阻塞导航）；email 缺省降级 id，title 恒为 id。
const whoamiQ = useMeWhoami({ query: { retry: false } });
const whoami = computed(() => whoamiQ.data.value?.data);

async function onLogout() {
  // logout() 先调 API 再清 session（async）；不 await 的话 router.push 时
  // isAuthenticated 仍 true，路由守卫把 /login 拦回工作区（E2E REQ-2026-004 抓出）
  await tenantStore.logout();
  router.push("/login");
}