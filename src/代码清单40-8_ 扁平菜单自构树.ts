function buildTree(menus: Menu[]): MenuNode[] {
  const byId = new Map<string, MenuNode>();
  for (const m of menus) byId.set(m.id, { menu: m, children: [], hasChildren: false });
  const roots: MenuNode[] = [];
  for (const m of menus) {
    const node = byId.get(m.id)!;
    if (m.parentId && byId.has(m.parentId)) {
      byId.get(m.parentId)!.children.push(node);
    } else {
      roots.push(node);
    }
  }
  for (const n of byId.values()) n.hasChildren = n.children.length > 0;
  // 兄弟内按 sortOrder,再按 path 二级排序（path 可选,空字符串靠后）
  const sortByOrder = (a: MenuNode, b: MenuNode) =>
    a.menu.sortOrder - b.menu.sortOrder || (a.menu.path ?? "").localeCompare(b.menu.path ?? "");
  const recurse = (ns: MenuNode[]) => {
    ns.sort(sortByOrder);
    for (const n of ns) recurse(n.children);
  };
  recurse(roots);
  return roots;
}