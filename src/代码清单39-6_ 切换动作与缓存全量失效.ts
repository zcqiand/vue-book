async function onSwitch(tenantId: string) {
  try {
    const res = await switchMut.mutateAsync({ tenantId, params: { clientId: "" } });
    tenantStore.setTenant(tenantId, null, res.data.accessToken);
    void qc.invalidateQueries(); // 租户切换后列表数据全部失效
    router.push(`/tenants/${tenantId}/members`);
  } catch (err) {
    const apiErr = toApiError(err);
    toast.error(
      apiErr.status === 404 ? "该租户不存在或你不是其成员" : `切换失败：${apiErr.message}`,
    );
  }
}