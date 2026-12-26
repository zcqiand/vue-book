async function onSubmit(e: Event) {
  e.preventDefault();
  if (!loginClientId.value) {
    toast.error("缺少 clientId：请通过 OAuth 跳转访问，或配置 VITE_LOGIN_CLIENT_ID");
    return;
  }
  try {
    const res = await loginMut.mutateAsync({
      data: {
        username: username.value,
        password: password.value,
        clientId: loginClientId.value,
      },
    });
    const { accessToken, refreshToken } = res.data;
    if (!accessToken || !refreshToken) {
      toast.error("登录响应缺少 token，请联系管理员");
      return;
    }
    const userId = res.data.user?.id ?? "";
    const currentTenantId = res.data.availableTenants?.[0]?.tenantId ?? "";
    tenantStore.login({
      accessToken,
      refreshToken,
      userId,
      username: username.value,
      email: res.data.user?.email,
      currentTenantId,
      tenantCode: null,
    });
    // ...（中间略：OAuth 跳板分支，无跳板则 router.push("/tenants")）
  } catch (err) {
    const apiErr = toApiError(err);
    // M01.F04.I02 - 423 = 失败锁定（shared LockedAccountResponse）
    if (apiErr.status === 423 && apiErr.body?.lockedUntil) {
      lockoutUntil.value = new Date(apiErr.body.lockedUntil);
      startLockoutTicker();
      toast.error(`账号已被锁定，请 ${lockoutRemaining.value ?? "15 分钟"} 后再试`);
      return;
    }
    // ...（中间略：401 提示「用户名或密码错误」等其余错误分支）
  }
}