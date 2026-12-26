fnTest(["M01.F04.I03"], "authenticated 缺权限 → 拦在 /403", async () => {
  // login 单租户 + 空 permissions → authenticated
  queue.push(
    { status: 200, data: { token: "t1", refreshToken: "r1", user: USER, tenants: [TENANT_A] } },
    { status: 200, data: { permissions: [] } },
  );
  const resp = await __testActions.login({ username: "admin", password: "x" });
  expect("code" in resp && resp.code ? false : true).toBe(true);
  const router = await mountGuard(["report:approve"]); // 要求一个没有的权限
  await flushPromises();
  expect(router.currentRoute.value.path).toBe("/403");
});

fnTest(["M01.F04.I03"], "authenticated 权限齐 → allowed=true 留在原地", async () => {
  queue.push(
    { status: 200, data: { token: "t1", refreshToken: "r1", user: USER, tenants: [TENANT_A] } },
    { status: 200, data: { permissions: ["report:approve"] } },
  );
  await __testActions.login({ username: "admin", password: "x" });
  const router = await mountGuard(["report:approve"]);
  expect(router.currentRoute.value.path).toBe("/secret");
});

// 2026-09-23 冷启动白屏根因：useRequireAuth 曾在 setup 时一次性算死
// allowed/checking（普通布尔非响应式）——hydrateAuth 的 /me 晚于 AppShell
// setup 返回时（冷 profile / 慢网），authState idle→authenticated 推进了
// store，但模板里的 checking 永远停在 true → 登录后白屏。
// 锁行为：mount 时 idle → 之后转 authenticated，探针必须翻转。
fnTest(
  ["M01.F04.I03"],
  "idle mount 后转 authenticated → 探针翻转（冷启动不卡 checking）",
  async () => {
    // ...（中间略：内存路由装配 /secret /login /403 与探针组件）
    const wrapper = mount(makeProbe(), { global: { plugins: [pinia, router] } });
    await flushPromises();
    expect(wrapper.text()).toBe("false|true"); // idle 挂起

    // 模拟 hydrate 晚到：login 推进 FSM → authenticated
    queue.push(
      { status: 200, data: { token: "t3", refreshToken: "r3", user: USER, tenants: [TENANT_A] } },
      { status: 200, data: { permissions: ["report:approve"] } },
    );
    await __testActions.login({ username: "admin", password: "x" });
    await flushPromises();
    expect(wrapper.text()).toBe("true|false"); // 响应式翻转
    expect(router.currentRoute.value.path).toBe("/secret");
  },
);