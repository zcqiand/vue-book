async function confirmDelete() {
  if (!deleteTarget.value) return;
  try {
    await deleteMut.mutateAsync({ tenantId: tenantId.value, userId: deleteTarget.value.id });
    deleteTarget.value = null;
    usersQ.refetch();
    toast.success("用户已删除");
  } catch (err) {
    toast.error(`删除失败：${toApiError(err).message}`);
  }
}