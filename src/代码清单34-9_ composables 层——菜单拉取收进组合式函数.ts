import { onErrorCaptured, onMounted, onUnmounted, ref } from "vue";
import { authGetMenus } from "@/api/endpoints/auth/auth";
import type { MenuNode as ContractMenuNode } from "@/api/endpoints/model";

export interface MenuNode {
  id: string;
  appId: string;
  parentId?: string;
  code: string;
  name: string;
  path?: string;
  icon?: string;
  type: "group" | "page" | "action";
  sortOrder: number;
  children: MenuNode[];
}

// ...（中间略）
export function useBackendMenus(): {
  data: () => MenuNode[] | null;
  loading: () => boolean;
  error: () => Error | null;
} {
  const data = ref<MenuNode[] | null>(null);
  const loading = ref(true);
  const error = ref<Error | null>(null);
  let cancelled = false;

  onMounted(() => {
    loading.value = true;
    authGetMenus()
      .then((resp) => {
        if (cancelled) return;
        data.value = resp.data.map(adaptContractMenu);
        loading.value = false;
      })
      .catch((cause: unknown) => {
        if (cancelled) return;
        error.value = cause instanceof Error ? cause : new Error(String(cause));
        loading.value = false;
      });
  });

  onUnmounted(() => {
    cancelled = true;
  });

  return { data: () => data.value, loading: () => loading.value, error: () => error.value };
}