import {
  useAdminTenantsCreateTenant,
  useAdminTenantsDeleteTenant,
  useAdminTenantsListTenants,
  useAdminTenantsUpdateTenant,
} from "../api/endpoints/admin-tenants/admin-tenants";

// ...（中间略）

const list = useAdminTenantsListTenants();
const createMut = useAdminTenantsCreateTenant();
const updateMut = useAdminTenantsUpdateTenant();
const deleteMut = useAdminTenantsDeleteTenant();

const tenants = (): Tenant[] => list.data.value?.data?.items ?? [];