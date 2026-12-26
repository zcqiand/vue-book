const list = useTenantRolesListSysRoles(tenantId, {} as any);
const createMut = useTenantRolesCreateSysRole();
const deleteMut = useTenantRolesDeleteSysRole();
const updateMut = useTenantRolesUpdateSysRole();

// ...（中间略）

async function onCreate(values: Record<string, unknown>) {
  try {
    // CreateSysRoleRequest 契约 required clientId（9/7 SSOT）；管理台自建角色
    // 归属 saas-console 自身 client（表单不暴露；语义见 shared ui-interaction-spec）
    await createMut.mutateAsync({
      tenantId: tenantId.value,
      data: {
        ...(values as unknown as CreateSysRoleRequest),
        clientId: "saas-console",
      },
    });
    createOpen.value = false;
    list.refetch();
    toast.success("角色已创建");
  } catch (err) {
    toast.error(`创建失败：${toApiError(err).message}`);
  }
}