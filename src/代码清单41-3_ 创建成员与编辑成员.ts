async function onCreate(values: Record<string, unknown>) {
  const roleIds = Array.isArray(values.roleIds) ? (values.roleIds as string[]) : [];
  try {
    const res = await createMut.mutateAsync({
      tenantId: tenantId.value,
      data: {
        username: String(values.username ?? "").trim(),
        password: String(values.password ?? ""),
        email: (values.email as string) || undefined,
      } as CreateSysUserRequest,
    });
    // ...（中间略）
    createOpen.value = false;
    usersQ.refetch();
    toast.success("用户已创建");
  } catch (err) {
    toast.error(`创建失败：${toApiError(err).message}`);
  }
}

// ...（中间略）

async function onUpdate(values: Record<string, unknown>) {
  if (!editTarget.value) return;
  try {
    // ...（中间略）
    await updateMut.mutateAsync({
      tenantId: tenantId.value,
      userId: editTarget.value.id,
      data: {
        email: values.email as string,
        mobile: (values.mobile as string) || undefined,
      } as UpdateSysUserRequest,
    });
    editTarget.value = null;
    usersQ.refetch();
    toast.success("用户已更新");
  } catch (err) {
    toast.error(`更新失败：${toApiError(err).message}`);
  }
}