async function onCreate(values: Record<string, unknown>) {
  try {
    await createMut.mutateAsync({ data: values as unknown as CreateTenantRequest });
    createOpen.value = false;
    list.refetch();
    toast.success("租户已创建");
  } catch (err) {
    toast.error(`创建失败：${toApiError(err).message}`);
  }
}

async function onUpdate(values: Record<string, unknown>) {
  if (!editTarget.value) return;
  try {
    await updateMut.mutateAsync({
      id: editTarget.value.id,
      data: {
        name: values.name as string,
        status: values.status as "active" | "suspended",
      } as UpdateTenantRequest,
    });
    editTarget.value = null;
    list.refetch();
    toast.success("租户已更新");
  } catch (err) {
    toast.error(`更新失败：${toApiError(err).message}`);
  }
}

async function confirmDelete() {
  if (!deleteTarget.value) return;
  try {
    await deleteMut.mutateAsync({ id: deleteTarget.value.id });
    deleteTarget.value = null;
    list.refetch();
    toast.success("租户已删除");
  } catch (err) {
    toast.error(`删除失败：${toApiError(err).message}`);
  }
}