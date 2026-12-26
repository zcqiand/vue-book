export const useTenantStore = defineStore("tenant", () => {
  // 会话持久化在 localStorage，store 首次被使用时同步水合
  const session = ref<PersistedSession>(loadSession());

  function setTenant(id: string | null, code: string | null, token: string | null): void {
    // 仅切换租户上下文，保留 user；token 缺省时沿用旧 Token
    persist({
      ...session.value,
      currentTenantId: id,
      tenantCode: code,
      accessToken: token ?? session.value.accessToken,
    });
  }

  const isAuthenticated = computed(() => Boolean(session.value.accessToken && session.value.user));

  return {
    currentTenantId: computed(() => session.value.currentTenantId),
    isAuthenticated,
    setTenant,
  };
});