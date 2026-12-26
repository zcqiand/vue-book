async function onAssignRoles(values: Record<string, unknown>) {
  if (!roleTarget.value) return;
  const roleIds = Array.isArray(values.roleIds) ? (values.roleIds as string[]) : [];
  try {
    await roleAssignMut.mutateAsync({
      tenantId: tenantId.value,
      userId: roleTarget.value.id,
      data: { roleIds },
    });
    roleTarget.value = null;
    usersQ.refetch();
    toast.success("角色已分配");
  } catch (err) {
    toast.error(`角色分配失败：${toApiError(err).message}`);
  }
}