async function save() {
  try {
    await saveMut.mutateAsync({
      tenantId: tenantId.value,
      roleId: roleId.value,
      data: { menuIds: Array.from(granted.value) } as SetSysRoleMenusRequest,
      params: {} as any,
    });
    grantQ.refetch();
    toast.success("菜单授权已保存");
  } catch (err) {
    toast.error(`保存失败：${toApiError(err).message}`);
  }
}