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

const route = useRoute();

// 选中态：递归遍历菜单树（不限深度），按 pathname 前缀匹配（镜像 react
// selectedCode；V016 seed 里 dash 是顶层 leaf，全树 walk 才能正确高亮）。
const selectedCode = computed<string | null>(() => {
  if (!props.menus) return null;
  const findMatch = (nodes: MenuNode[]): string | null => {
    for (const n of nodes) {
      if (n.path !== undefined) {
        if (n.path === "" && route.path === "/") return n.code;
        if (n.path !== "" && (route.path === n.path || route.path.startsWith(`${n.path}/`))) {
          return n.code;
        }
      }
      if (n.children.length > 0) {
        const hit = findMatch(n.children);
        if (hit) return hit;
      }
    }
    return null;
  };
  return findMatch(props.menus);
});