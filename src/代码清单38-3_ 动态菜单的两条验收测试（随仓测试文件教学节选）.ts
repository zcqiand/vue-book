fnTest(
  ["M01.F04.I01"],
  "成功：/api/auth/menus 契约树 → AppShell 分组侧栏渲染（镜像 react）",
  async () => {
    await toAuthenticated();
    queue.push({ status: 200, data: CONTRACT_MENUS });
    const wrapper = await mountShell();

    // 2026-09-23 镜像 react 深色侧栏重设计：分组头「总览」渲染（旧平铺决策
    // 作废），叶子「独有菜单X/Y」照常渲染
    expect(wrapper.text()).toContain("总览");
    expect(wrapper.text()).toContain("独有菜单X");
    expect(wrapper.text()).toContain("独有菜单Y");
    // 端点正确（防回退到旧 saas 路径）
    expect(calls).toContainEqual({ method: "GET", url: "/api/auth/menus" });
    expect(calls.some((c) => c.url.includes("/api/saas/"))).toBe(false);
  },
);

fnTest(["M01.F04.I01"], "失败：抛错上抛，AppShell 渲染错误态（demo 兜底删除）", async () => {
  await toAuthenticated();
  queue.push({ status: 500, data: { message: "boom" } });
  const wrapper = await mountShell();

  // 错误态（不再是 FALLBACK_NAV 的「型号维护」等静态叶子）
  expect(wrapper.text()).toContain("菜单加载失败");
  expect(wrapper.text()).toMatch(/HTTP 500/);
  // 静态 FALLBACK_NAV 不应漏出
  expect(wrapper.text()).not.toContain("型号维护");
  // 后端树的叶子不应出现
  expect(wrapper.text()).not.toContain("独有菜单X");
});