<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { ChevronLeft, ChevronRight } from "lucide-vue-next";
import { cn } from "@/lib/utils";
import { APP_VERSION } from "@/lib/app-meta";
import SidebarNavLeaf from "@/components/app/SidebarNavLeaf.vue";
import type { MenuNode } from "@/composables/use-backend-menus";

const props = withDefaults(
  defineProps<{
    /** 菜单树。null 表示还在加载（消费方 AppShell 的 useBackendMenus 未落定），
     *  渲染「（菜单加载中）」空状态；[] 渲染「（无菜单）」。 */
    menus: MenuNode[] | null;
    appCode: string;
    appName?: string | null;
  }>(),
  { appName: null },
);

// ...（中间略）
</script>
<!-- ...（中间略） -->
<template>
  <aside
    :class="
      cn(
        'shrink-0 bg-slate-900 text-white flex flex-col transition-[width] duration-200',
        effectiveCollapsed ? 'w-14' : 'w-60',
      )
    "
    :data-collapsed="effectiveCollapsed"
    data-fn="M01.F04.I01"
    data-testid="sidebar-nav"
    aria-label="主导航"
  >
    <!-- ...（中间略） -->

    <!-- 菜单树 -->
    <nav class="flex-1 overflow-y-auto px-2 py-3" aria-label="菜单树">
      <p
        v-if="menus === null"
        :class="cn('text-xs text-white/40', effectiveCollapsed ? 'text-center' : 'px-3')"
        data-testid="sidebar-menus-loading"
      >
        {{ effectiveCollapsed ? "…" : "（菜单加载中）" }}
      </p>
      <p
        v-else-if="menus.length === 0"
        :class="cn('text-xs text-white/40', effectiveCollapsed ? 'text-center' : 'px-3')"
      >
        {{ effectiveCollapsed ? "—" : "（无菜单）" }}
      </p>
      <template v-else>
        <SidebarNavLeaf
          v-for="node in menus"
          :key="node.id"
          :node="node"
          :depth="0"
          :selected="selectedCode"
          :collapsed="effectiveCollapsed"
          :group-collapsed="effectiveCollapsed ? new Set<string>() : groupCollapsed"
          @toggle-group="toggleGroup"
        />
      </template>
    </nav>

    <!-- ...（中间略） -->
  </aside>
</template>