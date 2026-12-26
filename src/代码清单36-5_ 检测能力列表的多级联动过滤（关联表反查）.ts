const items = computed<ListItem[]>(() => {
  const specialtyVal = filterVal(specialtyFilter.value);
  const objectVal = filterVal(objectFilter.value);
  const standardVal = filterVal(standardFilter.value);
  let rows = rawItems.value;
  if (props.resource === "parameters") {
    if (objectVal) {
      const allowed = new Set(
        objectParamLinks.value
          .filter((l) => l.inspectionObjectCode === objectVal)
          .map((l) => l.inspectionParameterCode),
      );
      rows = rows.filter((r) => allowed.has(r.code));
    }
    if (standardVal) {
      const allowed = new Set(
        stdParamLinks.value
          .filter((l) => l.inspectionStandardCode === standardVal)
          .map((l) => l.inspectionParameterCode),
      );
      rows = rows.filter((r) => allowed.has(r.code));
    }
    // ...（中间略：专项维度先查专项下项目编码，再经关联表反查参数，写法同上）
  }
  // ...（中间略：standards 视图按项目/专项过滤，与之同构）
  return rows;
});