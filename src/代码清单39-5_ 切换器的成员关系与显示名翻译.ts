const tenantStore = useTenantStore();
const router = useRouter();
const qc = useQueryClient();

const membershipsQ = useMeListMyTenants({ clientId: "" });
const tenantsQ = useAdminTenantsListTenants();
const switchMut = useMeSwitchTenant();

const memberships = computed(() => membershipsQ.data.value?.data ?? []);
const nameById = computed(
  () => new Map((tenantsQ.data.value?.data?.items ?? []).map((t) => [t.id, t.name])),
);

// ...（中间略）

const current = computed(() =>
  memberships.value.find((m) => m.tenantId === tenantStore.currentTenantId),
);