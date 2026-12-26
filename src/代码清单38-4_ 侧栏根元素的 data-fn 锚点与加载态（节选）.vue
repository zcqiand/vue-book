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
      <p
        v-if="menus === null"
        :class="cn('text-xs text-white/40', effectiveCollapsed ? 'text-center' : 'px-3')"
        data-testid="sidebar-menus-loading"
      >
        {{ effectiveCollapsed ? "…" : "（菜单加载中）" }}
      </p>