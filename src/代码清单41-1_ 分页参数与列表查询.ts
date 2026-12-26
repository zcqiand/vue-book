// I01 分页 + 状态过滤（page 0-based，家族约定 page=0/ps=20）；过滤/翻页变更回第 1 页。
const statusFilter = ref<TenantMemberStatus | "">("");
const page = ref(0);
const pageSize = ref(20);
const listParams = computed(() => ({
  page: page.value,
  pageSize: pageSize.value,
  ...(statusFilter.value ? { status: statusFilter.value } : {}),
}));

const usersQ = useTenantMembersListTenantUsers(tenantId, listParams);

// ...（中间略）

const users = computed<MemberUserRow[]>(() =>
  ((usersQ.data.value?.data?.items ?? []) as unknown as MemberUserRow[]).map(normalizeMemberRow),
);
const total = computed(() => usersQ.data.value?.data?.total ?? 0);