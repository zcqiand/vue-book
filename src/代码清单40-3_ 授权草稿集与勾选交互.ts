const grantQ = useTenantRoleMenusListSysRoleMenus(tenantId, roleId, {} as any);
const saveMut = useTenantRoleMenusSetSysRoleMenus();

const granted = ref<Set<string>>(new Set());

watch(
  () => grantQ.data.value?.data?.menuIds ?? [],
  (ids) => {
    granted.value = new Set(ids ?? []);
  },
  { immediate: true },
);

function toggle(id: string) {
  const next = new Set(granted.value);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  granted.value = next;
}

function clearAll() {
  granted.value = new Set();
}